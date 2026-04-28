import { useState } from "react";
import { useApp } from "../../context.jsx";
import { useToggle } from "../../hooks/useToggle.js";
import { AddGroupForm } from "./AddGroupForm.jsx";
import { Button } from "../ui/Button.jsx";
import { getId } from "../../lib/utils.js";

export function GroupList() {
  const { groups, selectedGroup, setSelectedGroup, deleteGroup, loading } = useApp();
  const { value: showAdd, toggle: toggleShowAdd } = useToggle(false);

  return (
    <div className="groups-section">
      <div className="groups-header">
        <h2>Your Groups</h2>
        <Button variant="small" onClick={toggleShowAdd}>
          {showAdd ? "Cancel" : "+ New"}
        </Button>
      </div>

      {showAdd && <AddGroupForm onClose={toggleShowAdd} />}

      {loading ? (
        <p className="loading-inline">Loading...</p>
      ) : (
        <ul className="groups-list">
          {groups.map((group) => {
            const groupId = getId(group);
            const isSelected = getId(selectedGroup) === groupId;
            return (
              <li
                key={groupId}
                className={isSelected ? "selected" : ""}
                onClick={() => setSelectedGroup(group)}
              >
                <div className="group-info">
                  <h3>{group.name}</h3>
                  <span>{group.members?.length || 0} members</span>
                </div>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm("Delete this group?")) deleteGroup(groupId);
                  }}
                  aria-label="Delete group"
                >
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

