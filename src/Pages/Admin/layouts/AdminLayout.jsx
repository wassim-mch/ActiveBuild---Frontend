import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Sécurité supplémentaire
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <div className="admin-wrapper">
      
      {/* Overlay mobile */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}

      <AdminSidebar 
        isOpen={open} 
        closeSidebar={() => setOpen(false)} 
      />

      <div className="main-area">
        <AdminNavbar toggleSidebar={() => setOpen(true)} />

        <div className="content-area">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
