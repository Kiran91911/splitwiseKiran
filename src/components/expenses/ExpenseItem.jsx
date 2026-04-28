import { Button } from "../ui/Button.jsx";
import { formatCurrency } from "../../lib/utils.js";

export function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <li className="expense-item">
      <div className="expense-info">
        <span className="expense-desc">{expense.description}</span>
        <span className="expense-date">{expense.date}</span>
      </div>
      <div className="expense-amount">
        <span className="amount">{formatCurrency(expense.amount)}</span>
        <span className="paid-by">paid by {expense.paidBy}</span>
      </div>
      <div className="expense-actions">
        <Button variant="ghost" className="edit-btn" onClick={() => onEdit(expense)}>
          Edit
        </Button>
        <Button variant="danger" className="delete-btn-small" onClick={() => onDelete(expense)}>
          Delete
        </Button>
      </div>
    </li>
  );
}

