import { Header } from "./Header.jsx";
import { GroupList } from "../groups/GroupList.jsx";

export function Sidebar() {
  return (
    <aside className="sidebar">
      <Header />
      <GroupList />
    </aside>
  );
}

