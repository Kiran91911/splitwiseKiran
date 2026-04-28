import { useApp } from "../../context.jsx";
import { MemberItem } from "./MemberItem.jsx";
import { EmptyState } from "../ui/EmptyState.jsx";
import { getId } from "../../lib/utils.js";

export function MembersTab() {
  const { selectedGroup } = useApp();
  const members = selectedGroup?.members || [];

  return (
    <div className="members-tab">
      <h3>Members & Balances</h3>
      {members.length === 0 ? (
        <EmptyState message="No members yet." />
      ) : (
        <ul className="members-list">
          {members.map((member) => (
            <MemberItem key={getId(member)} member={member} />
          ))}
        </ul>
      )}
    </div>
  );
}

