/**
 * Reusable Tabs component
 * @param {string[]} tabs - array of tab objects { id, label }
 * @param {string} activeTab - currently active tab id
 * @param {Function} onChange - callback when tab changes
 */
export function Tabs({ tabs = [], activeTab, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => {
        const id = typeof tab === "string" ? tab : tab.id;
        const label = typeof tab === "string" ? tab : tab.label;
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            role="tab"
            aria-selected={isActive}
            className={`tab ${isActive ? "tab--active" : ""}`}
            onClick={() => onChange(id)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

