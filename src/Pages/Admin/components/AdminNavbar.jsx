export default function AdminNavbar({ toggleSidebar }) {
  return (
    <div className="topbar">
      <button className="menu-btn" onClick={toggleSidebar}>☰</button>
      <h4>Dashboard Admin</h4>
      <div className="admin-user">Admin</div>
    </div>
  );
}
