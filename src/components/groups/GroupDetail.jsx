import { useState } from "react";
import { Tabs } from "../ui/Tabs.jsx";
import { ExpenseTab } from "../expenses/ExpenseTab.jsx";
import { MembersTab } from "../members/MembersTab.jsx";
import { InviteTab } from "../invite/InviteTab.jsx";
import { TABS } from "../../lib/constants.js";

const TAB_CONFIG = [
  { id: TABS.EXPENSES, label: "Expenses" },
  { id: TABS.MEMBERS, label: "Members" },
  { id: TABS.INVITE, label: "Invite" },
];

export function GroupDetail({ group }) {
  const [activeTab, setActiveTab] = useState(TABS.EXPENSES);

  if (!group) return null;

  return (
    <div className="group-detail">
      <h2>{group.name}</h2>
      <Tabs tabs={TAB_CONFIG} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === TABS.EXPENSES && <ExpenseTab />}
      {activeTab === TABS.MEMBERS && <MembersTab />}
      {activeTab === TABS.INVITE && <InviteTab />}
    </div>
  );
}

