import { useState } from "react";
import { useApp } from "../../context.jsx";
import { useForm } from "../../hooks/useForm.js";
import { Input } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";
import { getId } from "../../lib/utils.js";

export function InviteTab() {
  const { selectedGroup, inviteMember } = useApp();
  const [message, setMessage] = useState("");

  const { values, handleSubmit, setValue, isSubmitting } = useForm(
    { email: "", name: "" },
    {
      onSubmit: async ({ email, name }) => {
        const creator = selectedGroup?.members?.[0];
        const result = await inviteMember(
          getId(selectedGroup),
          email,
          name,
          creator?.email
        );
        setMessage(result?.message || "Invitation sent!");
        setTimeout(() => setMessage(""), 5000);
      },
      validate: (vals) => {
        const errs = {};
        if (!vals.email) errs.email = "Email is required";
        return errs;
      },
    }
  );

  return (
    <div className="invite-tab">
      <h3>Invite Member</h3>
      <p>Send an email invitation to join this group.</p>

      <form className="form-invite" onSubmit={handleSubmit}>
        <Input
          name="email"
          type="email"
          placeholder="Email address"
          value={values.email}
          onChange={(e) => setValue("email", e.target.value)}
          required
        />
        <Input
          name="name"
          type="text"
          placeholder="Name (optional)"
          value={values.name}
          onChange={(e) => setValue("name", e.target.value)}
        />
        <Button type="submit" variant="primary" loading={isSubmitting}>
          Send Invitation
        </Button>
      </form>

      {message && <p className="success-message">{message}</p>}

      <div className="current-members">
        <h4>Current Members</h4>
        <ul>
          {selectedGroup?.members?.map((m) => (
            <li key={getId(m)}>
              {m.name} ({m.email})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

