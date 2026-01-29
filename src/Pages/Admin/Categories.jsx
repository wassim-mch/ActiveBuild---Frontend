import { useState, useEffect } from "react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../Api/api";

export default function Categories() {
  const [nom, setNom] = useState("");
  const [description, setDescription] = useState(""); // Nouveau champ description
  const [img, setImg] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch categories
  const fetchCategoriesData = async () => {
    try {
      const res = await getCategories();
      console.log("fetch categories:", res.data);
      setCategories(Array.isArray(res.data.categories) ? res.data.categories : []);
    } catch (err) {
      console.error("Erreur fetch categories:", err);
      setCategories([]);
    }
  };

  useEffect(() => {
    fetchCategoriesData();
  }, []);

  // Ajouter / Modifier
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nom.trim() || !description.trim()) {
      setMessage("Le nom et la description sont requis");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", nom);
      formData.append("description", description);
      if (img) formData.append("img", img);

      if (editingId) {
        await updateCategory(editingId, formData);
        setMessage("Catégorie modifiée ✅");
      } else {
        await createCategory(formData);
        setMessage("Catégorie créée ✅");
      }

      setNom("");
      setDescription("");
      setImg(null);
      setEditingId(null);
      fetchCategoriesData();
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de la sauvegarde ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cat) => {
    setNom(cat.name);
    setDescription(cat.description);
    setEditingId(cat.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette catégorie ?")) return;
    try {
      await deleteCategory(id);
      setMessage("Catégorie supprimée ✅");
      fetchCategoriesData();
    } catch (err) {
      console.error(err);
      setMessage("Erreur suppression ❌");
    }
  };

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Gestion des catégories</h3>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="mb-3">{editingId ? "Modifier la catégorie" : "Créer une catégorie"}</h5>

          {message && <div className="alert alert-info">{message}</div>}

          <form onSubmit={handleSubmit} className="row g-2">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Nom de la catégorie"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setImg(e.target.files[0])}
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100" disabled={loading}>
                {loading ? "En cours..." : editingId ? "Modifier" : "Créer"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="mb-3">Liste des catégories</h5>

          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Nom</th>
                <th>Description</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">Aucune catégorie</td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id}>
                    <td>{cat.id}</td>
                    <td>
                      <img
                        src={`http://127.0.0.1:8000/storage/${cat.img}`}
                        alt={cat.name}
                        style={{
                          width: "80px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "4px",
                        }}
                      />
                    </td>
                    <td>{cat.name}</td>
                    <td className="scroll-description">{cat.description}</td>
                    <td>{new Date(cat.created_at).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(cat)}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(cat.id)}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
