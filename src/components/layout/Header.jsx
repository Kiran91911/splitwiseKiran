import { useApp } from "../../context.jsx";

export function Header() {
  const { user, logout } = useApp();

  return (
    <div className="sidebar-header-top">
      <h1>SplitBill</h1>
      <div className="user-info">
        <span>{user?.username}</span>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

