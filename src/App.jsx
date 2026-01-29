import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

// Client pages
import Home from "./Pages/Client/Home";
import Products from "./Pages/Client/Products";
import Card from "./Pages/Client/Card";
import Contact from "./Pages/Client/Contact";
import Entreprise from "./Pages/Client/Entreprise";
import ProductDetails from "./Pages/Client/ProductDetails"; // <-- ajoutée

// Admin pages
import AdminLogin from "./Pages/Admin/Login";
import Dashboard from "./Pages/Admin/Dashboard";
import Categories from "./Pages/Admin/Categories";
import Commandes from "./Pages/Admin/Commandes";
import AdminProducts from "./Pages/Admin/Products";
import Devis from "./Pages/Admin/Devis";
import AdminProfile from "./Pages/Admin/Profile";

// Admin layout
import AdminLayout from "./Pages/Admin/layouts/AdminLayout";

// Auth guard
import ProtectedRoute from "./Auth/ProtectedRoute";

import "./App.css";

/* Layout wrapper pour gérer Navbar/Footer */
function LayoutWrapper({ children }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
  {!isAdminRoute && <Navbar />}

  {isAdminRoute ? (
    children
  ) : (
    <div className="main-content">
      {children}
    </div>
  )}

  {!isAdminRoute && <Footer />}
</>
  );
}

function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>

          {/* ================= CLIENT ROUTES ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/card" element={<Card />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/entreprise" element={<Entreprise />} />
          <Route path="/product/:slug/:id" element={<ProductDetails />} />


          {/* ================= ADMIN LOGIN ================= */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* ================= ADMIN PANEL (PROTECTED) ================= */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="categories" element={<Categories />} />
            <Route path="devis" element={<Devis />} />
            <Route path="commandes" element={<Commandes />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="profile" element={<AdminProfile />} />
          </Route>

          {/* ================= 404 ================= */}
          <Route
            path="*"
            element={<h1 style={{ textAlign: "center" }}>404 - Page introuvable</h1>}
          />

        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
