import { useEffect, useState } from "react";
import { getCategories, getProduits, createProduit, updateProduit, deleteProduit } from "../../Api/api";

export default function AdminProducts() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_id: "",
    img: null,
  });

  const fetchData = async () => {
    try {
      const catRes = await getCategories();
      const prodRes = await getProduits();

      setCategories(catRes.data.categories);
      setProduits(prodRes.data.produits);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      setFormData({ ...formData, img: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.category_id) {
      setMessage("Tous les champs sont requis");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key]) data.append(key, formData[key]);
    });

    try {
      if (editingId) {
        await updateProduit(editingId, data);
        setMessage("Produit modifié");
      } else {
        await createProduit(data);
        setMessage("Produit créé");
      }

      setFormData({ name: "", description: "", category_id: "", img: null });
      setEditingId(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de l'opération");
    }
  };

  const handleEdit = (prod) => {
    setEditingId(prod.id);
    setFormData({
      name: prod.name,
      description: prod.description,
      category_id: prod.category_id,
      img: null,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce produit ?")) return;

    try {
      await deleteProduit(id);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="container-fluid">
      <h3>Gestion des Produits</h3>

      <button className="btn btn-primary mb-3" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Fermer" : "Ajouter un produit"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-3 mb-4">
          {message && <div className="alert alert-info">{message}</div>}

          <input type="text" name="name" placeholder="Nom" className="form-control mb-2" value={formData.name} onChange={handleChange} />

          <select name="category_id" className="form-control mb-2" value={formData.category_id} onChange={handleChange}>
            <option value="">Choisir catégorie</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          <input type="text" name="description" placeholder="Description" className="form-control mb-2" value={formData.description} onChange={handleChange} />

          <input type="file" name="img" className="form-control mb-3" onChange={handleChange} />

          <button className="btn btn-success">{editingId ? "Modifier" : "Créer"}</button>
        </form>
      )}

      <table className="table table-hover">
        <thead>
          <tr>
            <th>#</th>
            <th>Image</th>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {produits.map(prod => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>
                <img src={`http://127.0.0.1:8000/storage/${prod.img}`} width="50" />
              </td>
              <td>{prod.name}</td>
              <td>{categories.find(c => c.id === prod.category_id)?.name}</td>
              <td className="scroll-description">{prod.description}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(prod)}>✏️</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(prod.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
