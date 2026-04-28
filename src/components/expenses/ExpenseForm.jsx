import { Input, Select } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";
import { useApp } from "../../context.jsx";

export function ExpenseForm({
  mode = "add",
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting,
}) {
  const { selectedGroup } = useApp();
  const isEdit = mode === "edit";

  return (
    <form className="form-add-expense" onSubmit={onSubmit}>
      <h4>{isEdit ? "Edit Expense" : "Add Expense"}</h4>
      <Input
        name="description"
        type="text"
        placeholder="Description (e.g. Dinner)"
        value={initialValues.description}
        onChange={(e) => initialValues.onChange("description", e.target.value)}
        required
      />
      <Input
        name="amount"
        type="number"
        placeholder="Amount ($)"
        value={initialValues.amount}
        onChange={(e) => initialValues.onChange("amount", e.target.value)}
        required
        min="0.01"
        step="0.01"
      />
      <Select
        name="paidBy"
        value={initialValues.paidBy}
        onChange={(e) => initialValues.onChange("paidBy", e.target.value)}
        placeholder="Who paid?"
        required
      >
        {selectedGroup?.members?.map((m) => (
          <option key={m._id || m.id} value={m.name}>
            {m.name}
          </option>
        ))}
      </Select>

      {!isEdit && initialValues.splitWith !== undefined && (
        <SplitWithSelector
          members={selectedGroup?.members || []}
          selected={initialValues.splitWith}
          onToggle={initialValues.onToggleSplitWith}
        />
      )}

      <div className="form-actions">
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {isEdit ? "Update" : "Add Expense"}
        </Button>
        {isEdit && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

function SplitWithSelector({ members, selected, onToggle }) {
  return (
    <div className="split-with">
      <label className="split-with-label">Split with:</label>
      {members.map((m) => (
        <label key={m._id || m.id} className="checkbox-label">
          <input
            type="checkbox"
            checked={selected.includes(m.name)}
            onChange={() => onToggle(m.name)}
          />
          {m.name}
        </label>
      ))}
    </div>
  );
}

