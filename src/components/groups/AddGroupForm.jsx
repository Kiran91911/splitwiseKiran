import { useForm } from "../../hooks/useForm.js";
import { Input } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";
import { useApp } from "../../context.jsx";

export function AddGroupForm({ onClose }) {
  const { createGroup } = useApp();

  const { values, handleSubmit, setValue } = useForm(
    { name: "", yourName: "", yourEmail: "" },
    {
      onSubmit: async ({ name, yourName, yourEmail }) => {
        await createGroup(name, yourName, yourEmail);
        onClose();
      },
      validate: (vals) => {
        const errs = {};
        if (!vals.name?.trim()) errs.name = "Group name is required";
        return errs;
      },
    }
  );

  return (
    <form className="form-add-group" onSubmit={handleSubmit}>
      <Input
        name="name"
        type="text"
        placeholder="Group name (e.g. Weekend Trip)"
        value={values.name}
        onChange={(e) => setValue("name", e.target.value)}
        required
      />
      <Input
        name="yourName"
        type="text"
        placeholder="Your name"
        value={values.yourName}
        onChange={(e) => setValue("yourName", e.target.value)}
      />
      <Input
        name="yourEmail"
        type="email"
        placeholder="Your email"
        value={values.yourEmail}
        onChange={(e) => setValue("yourEmail", e.target.value)}
      />
      <div className="form-actions">
        <Button type="submit" variant="primary" fullWidth>
          Create Group
        </Button>
      </div>
    </form>
  );
}

