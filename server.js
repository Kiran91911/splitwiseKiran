/**
 * SplitBill API Server
 * Express + JSON File Database (zero-config, no MongoDB needed)
 */

import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ==================== DATABASE ====================
const DB_PATH = path.join(process.cwd(), "db.json");
let nextId = 1;

function loadDB() {
  try {
    if (fs.existsSync(DB_PATH)) {
      return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
    }
  } catch (err) {
    console.error("[DB] Load error:", err.message);
  }
  return { users: [], groups: [] };
}

function saveDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("[DB] Save error:", err.message);
  }
}

let db = loadDB();

function generateId() {
  return String(Date.now()) + String(nextId++);
}

// ==================== MIDDLEWARE ====================
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }
  try {
    const decoded = jwt.verify(
      authHeader.split(" ")[1],
      process.env.JWT_SECRET || "fallback-secret"
    );
    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

// ==================== ROUTES: AUTH ====================

const authRouter = express.Router();

authRouter.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (db.users.find((u) => u.email === email || u.username === username)) {
      return res.status(400).json({ error: "User already exists" });
    }

    const user = {
      _id: generateId(),
      username,
      email,
      password: await bcrypt.hash(password, 10),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.users.push(user);
    saveDB(db);

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "7d" }
    );
    res.status(201).json({
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  })
);

authRouter.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = db.users.find((u) => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "7d" }
    );
    res.json({
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  })
);

authRouter.get(
  "/me",
  authMiddleware,
  asyncHandler(async (req, res) => {
    const user = db.users.find((u) => u._id === req.userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ id: user._id, username: user.username, email: user.email });
  })
);

app.use("/api/auth", authRouter);

// ==================== ROUTES: GROUPS ====================

const groupsRouter = express.Router();
groupsRouter.use(authMiddleware);

// List user's groups
groupsRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    res.json(db.groups.filter((g) => g.createdBy === req.userId));
  })
);

// Create group
groupsRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, yourName, yourEmail } = req.body;
    if (!name) return res.status(400).json({ error: "Group name is required" });

    const group = {
      _id: generateId(),
      name,
      members: [
        {
          _id: generateId(),
          name: yourName || "You",
          email: yourEmail || "you@example.com",
          balance: 0,
        },
      ],
      expenses: [],
      createdBy: req.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.groups.push(group);
    saveDB(db);
    res.status(201).json(group);
  })
);

// Delete group
groupsRouter.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const idx = db.groups.findIndex(
      (g) => g._id === req.params.id && g.createdBy === req.userId
    );
    if (idx === -1) return res.status(404).json({ error: "Group not found" });
    db.groups.splice(idx, 1);
    saveDB(db);
    res.status(204).send();
  })
);

// ==================== ROUTES: EXPENSES ====================

// Add expense
groupsRouter.post(
  "/:id/expenses",
  asyncHandler(async (req, res) => {
    const group = db.groups.find(
      (g) => g._id === req.params.id && g.createdBy === req.userId
    );
    if (!group) return res.status(404).json({ error: "Group not found" });

    const { description, amount, paidBy, splitWith } = req.body;
    const expense = {
      _id: generateId(),
      description,
      amount: parseFloat(amount),
      paidBy,
      splitWith,
      date: new Date().toISOString().split("T")[0],
    };
    group.expenses.push(expense);

    const splitAmount = expense.amount / splitWith.length;
    group.members.forEach((m) => {
      if (m.name === paidBy) m.balance += expense.amount;
      if (splitWith.includes(m.name)) m.balance -= splitAmount;
    });

    saveDB(db);
    res.status(201).json(expense);
  })
);

// Edit expense
groupsRouter.put(
  "/:id/expenses/:expenseId",
  asyncHandler(async (req, res) => {
    const group = db.groups.find(
      (g) => g._id === req.params.id && g.createdBy === req.userId
    );
    if (!group) return res.status(404).json({ error: "Group not found" });

    const expense = group.expenses.find((e) => e._id === req.params.expenseId);
    if (!expense) return res.status(404).json({ error: "Expense not found" });

    // Revert old balances
    const oldSplit = expense.amount / (expense.splitWith?.length || 1);
    group.members.forEach((m) => {
      if (m.name === expense.paidBy) m.balance -= expense.amount;
      if (expense.splitWith?.includes(m.name)) m.balance += oldSplit;
    });

    // Apply new values
    expense.description = req.body.description;
    expense.amount = parseFloat(req.body.amount);
    expense.paidBy = req.body.paidBy;

    // Recalculate
    const newSplit = expense.amount / (expense.splitWith?.length || 1);
    group.members.forEach((m) => {
      if (m.name === expense.paidBy) m.balance += expense.amount;
      if (expense.splitWith?.includes(m.name)) m.balance -= newSplit;
    });

    saveDB(db);
    res.json(expense);
  })
);

// Delete expense
groupsRouter.delete(
  "/:id/expenses/:expenseId",
  asyncHandler(async (req, res) => {
    const group = db.groups.find(
      (g) => g._id === req.params.id && g.createdBy === req.userId
    );
    if (!group) return res.status(404).json({ error: "Group not found" });

    const expense = group.expenses.find((e) => e._id === req.params.expenseId);
    if (!expense) return res.status(404).json({ error: "Expense not found" });

    const splitAmount = expense.amount / (expense.splitWith?.length || 1);
    group.members.forEach((m) => {
      if (m.name === expense.paidBy) m.balance -= expense.amount;
      if (expense.splitWith?.includes(m.name)) m.balance += splitAmount;
    });

    group.expenses = group.expenses.filter((e) => e._id !== req.params.expenseId);
    saveDB(db);
    res.status(204).send();
  })
);

// ==================== ROUTES: INVITE ====================

groupsRouter.post(
  "/:id/invite",
  asyncHandler(async (req, res) => {
    const group = db.groups.find(
      (g) => g._id === req.params.id && g.createdBy === req.userId
    );
    if (!group) return res.status(404).json({ error: "Group not found" });

    const { email, name, fromEmail } = req.body;
    const creator = group.members[0];
    const creatorEmail = fromEmail || creator?.email || "no-reply@splitbill.app";
    const creatorName = creator?.name || "Group Admin";

    const member = {
      _id: generateId(),
      name: name || email.split("@")[0],
      email,
      balance: 0,
    };
    group.members.push(member);
    saveDB(db);

    // Try email
    try {
      const smtpUser = process.env.SMTP_USER;
      if (!smtpUser) {
        return res.status(201).json({
          member,
          message: `Member added. Configure SMTP to send real emails.`,
        });
      }

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: process.env.SMTP_PORT || 587,
        secure: false,
        auth: { user: smtpUser, pass: process.env.SMTP_PASS || "" },
      });

      await transporter.sendMail({
        from: `"${creatorName} via SplitBill" <${smtpUser}>`,
        replyTo: `"${creatorName}" <${creatorEmail}>`,
        to: email,
        subject: `Invitation to join "${group.name}" from ${creatorName}`,
        html: `
          <h2>You've been invited!</h2>
          <p>Hi ${member.name},</p>
          <p><strong>${creatorName}</strong> has invited you to join "<strong>${group.name}</strong>" on SplitBill.</p>
          <p><a href="http://localhost:3000">Open the app</a> to view the group.</p>
        `,
      });

      res.status(201).json({ member, message: "Invitation sent successfully!" });
    } catch (err) {
      console.error("[Email] Failed:", err.message);
      res.status(201).json({
        member,
        message: "Member added but email failed. Check SMTP config.",
      });
    }
  })
);

app.use("/api/groups", groupsRouter);

// ==================== DEBUG ====================
app.get("/api/debug/db", (req, res) => {
  res.json({
    users: db.users.map((u) => ({
      _id: u._id,
      username: u.username,
      email: u.email,
    })),
    groups: db.groups.length,
  });
});

// ==================== ERROR HANDLER ====================
app.use((err, _req, res, _next) => {
  console.error("[Error]", err.message);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

// ==================== START ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] Running on http://localhost:${PORT}`);
  console.log(`[DB]      File: ${DB_PATH}`);
});

