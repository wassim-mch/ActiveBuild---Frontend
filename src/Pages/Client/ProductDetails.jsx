import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduitPublic, createDevis, getProduitsPublic } from "../../Api/api";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [otherProducts, setOtherProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    hauteur: "",
    largeur: "",
    quantite: 1,
    type: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProduitPublic(id);
        setProduct(res.data.produit);

        const all = await getProduitsPublic();
        const produits = all.data.produits.filter(p => p.id !== res.data.produit.id);
        setOtherProducts(produits.slice(0, 5)); // max 5 produits
      } catch (err) {
        console.error(err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const submitDevis = async () => {
    if (!form.name || !form.phone) {
      alert("Veuillez remplir votre nom et téléphone !");
      return;
    }
    try {
      await createDevis({ ...form, type: product.name });
      alert("✅ Votre demande de DEVIS a été effectuée ! Vous serez contacté(e).");
      setForm({ name: "", phone: "", hauteur: "", largeur: "", quantite: 1, type: "" });
    } catch (err) {
      console.error(err);
      alert("❌ Erreur lors de l'envoi du devis !");
    }
  };

  if (loading) return <h2>Chargement…</h2>;
  if (!product) return <h2>Produit introuvable</h2>;

  return (
    <div className="product-page container">
      <div className="product-main row">
        {/* Image Produit */}
        <div className="col-md-6">
          <div className="product-img-card">
            <img src={`http://127.0.0.1:8000/storage/${product.img}`} alt={product.name} />
          </div>
        </div>

        {/* Formulaire de devis */}
        <div className="col-md-6">
          <div className="product-info-card">
            <h2>{product.name}</h2>
            <p>{product.description}</p>

            <div className="form-group">
              <input type="text" name="name" placeholder="Nom" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <input type="text" name="phone" placeholder="Téléphone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <input type="text" name="hauteur" placeholder="Hauteur" value={form.hauteur} onChange={handleChange} />
            </div>
            <div className="form-group">
              <input type="text" name="largeur" placeholder="Largeur" value={form.largeur} onChange={handleChange} />
            </div>
            <div className="form-group">
              <input type="number" name="quantite" value={form.quantite} min="1" onChange={handleChange} />
            </div>
            <button className="btn-submit" onClick={submitDevis}>Envoyer devis</button>
          </div>
        </div>
      </div>

      {/* Autres produits */}
      {otherProducts.length > 0 && (
        <div className="other-products-section">
          <h3>Autres produits à voir</h3>
          <div className="other-products-grid">
            {otherProducts.map(p => (
              <div className="other-product-card" key={p.id}>
                <img src={`http://127.0.0.1:8000/storage/${p.img}`} alt={p.name} />
                <h5>{p.name}</h5>
                <span className="category">{p.category?.name}</span>
                <button
                  className="btn-view"
                  onClick={() => navigate(`/product/${p.name.toLowerCase().replace(/\s+/g, "-")}/${p.id}`)}
                >
                  Voir
                </button>
              </div>
            ))}
          </div>
          <div className="see-all-btn-wrapper">
            <button className="see-all-btn" onClick={() => navigate("/products")}>
              Parcourir tous les produits
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
