/**
 * Reusable empty state message
 */
export function EmptyState({ message = "No data yet.", action }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
      {action}
    </div>
  );
}

