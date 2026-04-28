import { useState } from "react";
import { useApp } from "../../context.jsx";
import { useForm } from "../../hooks/useForm.js";
import { useToggle } from "../../hooks/useToggle.js";
import { ExpenseForm } from "./ExpenseForm.jsx";
import { ExpenseItem } from "./ExpenseItem.jsx";
import { EmptyState } from "../ui/EmptyState.jsx";
import { Button } from "../ui/Button.jsx";
import { getId } from "../../lib/utils.js";

export function ExpenseTab() {
  const { selectedGroup, addExpense, updateExpense, deleteExpense } = useApp();
  const { value: showForm, toggle: toggleShowForm, on: showFormOn } = useToggle(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const isEdit = !!editingExpense;

  const {
    values,
    setValue,
    setValues,
    handleSubmit,
    isSubmitting,
    reset,
  } = useForm(
    { description: "", amount: "", paidBy: "", splitWith: [] },
    {
      onSubmit: async (vals) => {
        const groupId = getId(selectedGroup);
        if (isEdit) {
          await updateExpense(groupId, getId(editingExpense), vals.description, vals.amount, vals.paidBy);
        } else {
          if (vals.splitWith.length === 0) return;
          await addExpense(groupId, vals.description, vals.amount, vals.paidBy, vals.splitWith);
        }
        cancelEdit();
      },
    }
  );

  function startEdit(expense) {
    setEditingExpense(expense);
    setValues({
      description: expense.description,
      amount: expense.amount,
      paidBy: expense.paidBy,
      splitWith: expense.splitWith || [],
    });
    showFormOn(); // ensure form is visible
  }

  function cancelEdit() {
    setEditingExpense(null);
    reset();
    if (!isEdit) toggleShowForm();
  }

  function handleToggleSplitWith(name) {
    setValue("splitWith", (prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  }

  async function handleDelete(expense) {
    if (window.confirm("Delete this expense?")) {
      await deleteExpense(getId(selectedGroup), getId(expense));
    }
  }

  const expenses = selectedGroup?.expenses || [];

  return (
    <div className="expenses-tab">
      <div className="expenses-header">
        <h3>Expenses</h3>
        {!isEdit && (
          <Button variant="small" onClick={toggleShowForm}>
            {showForm ? "Cancel" : "+ Add Expense"}
          </Button>
        )}
      </div>

      {showForm && (
        <ExpenseForm
          mode={isEdit ? "edit" : "add"}
          initialValues={{
            description: values.description,
            amount: values.amount,
            paidBy: values.paidBy,
            splitWith: values.splitWith,
            onChange: setValue,
            onToggleSplitWith: handleToggleSplitWith,
          }}
          onSubmit={handleSubmit}
          onCancel={cancelEdit}
          isSubmitting={isSubmitting}
        />
      )}

      {expenses.length === 0 ? (
        <EmptyState message="No expenses yet. Add one!" />
      ) : (
        <ul className="expenses-list">
          {expenses.map((expense) => (
            <ExpenseItem
              key={getId(expense)}
              expense={expense}
              onEdit={startEdit}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

