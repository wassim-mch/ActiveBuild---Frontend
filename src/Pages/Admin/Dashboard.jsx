import { useEffect, useState } from "react";
import { getProduits, getCategories } from "../../Api/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({
    produits: 0,
    categories: 0,
  });

  const [recentProduits, setRecentProduits] = useState([]);
  const [recentCategories, setRecentCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([getProduits(), getCategories()]);

        const allProduits = Array.isArray(prodRes.data.produits) ? prodRes.data.produits : [];
        const allCategories = Array.isArray(catRes.data.categories) ? catRes.data.categories : [];

        // Stats
        setStats({
          produits: allProduits.length,
          categories: allCategories.length,
        });

        // Sauver catégories pour mapping produit -> nom catégorie
        setCategories(allCategories);

        // Trier et prendre 5 derniers produits/catégories
        const sortedProds = [...allProduits].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setRecentProduits(sortedProds.slice(0, 5));

        const sortedCats = [...allCategories].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );
        setRecentCategories(sortedCats.slice(0, 5));
      } catch (err) {
        console.error("Erreur fetch dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Chargement...</p>;

  return (
    <div className="dashboard-container">
      <h3 className="mb-4">Tableau de bord</h3>

      {/* Cartes statistiques */}
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h4>Produits</h4>
          <p>{stats.produits}</p>
        </div>
        <div className="dashboard-card">
          <h4>Catégories</h4>
          <p>{stats.categories}</p>
        </div>
      </div>

      {/* 5 derniers produits */}
      <div className="dashboard-table mb-4">
        <h5 className="mb-3">Derniers produits ajoutés</h5>
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Nom</th>
              <th>Catégorie</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {recentProduits.map((prod) => (
              <tr key={prod.id}>
                <td>
                  {prod.img && (
                    <img
                      src={`http://127.0.0.1:8000/storage/${prod.img}`}
                      alt={prod.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  )}
                </td>
                <td>{prod.id}</td>
                <td>{prod.name}</td>
                <td>{categories.find((c) => c.id === prod.category_id)?.name || "—"}</td>
                <td className="scroll-description">{prod.description}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
        <button className="btn btn-sm btn-primary mt-2" onClick={() => navigate("/admin/products")}>
          Voir tous les produits
        </button>
      </div>

      {/* 5 dernières catégories */}
      <div className="dashboard-table mb-4">
        <h5 className="mb-3">Dernières catégories ajoutées</h5>
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Nom</th>
              <th>Description</th>
              
            </tr>
          </thead>
          <tbody>
            {recentCategories.map((cat) => (
              <tr key={cat.id}>
                <td>
                  {cat.img && (
                    <img
                      src={`http://127.0.0.1:8000/storage/${cat.img}`}
                      alt={cat.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "5px",
                      }}
                    />
                  )}
                </td>
                <td>{cat.id}</td>
                <td>{cat.name}</td>
                <td className="scroll-description">{cat.description}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
        <button className="btn btn-sm btn-primary mt-2" onClick={() => navigate("/admin/categories")}>
          Voir toutes les catégories
        </button>
      </div>
    </div>
  );
}
