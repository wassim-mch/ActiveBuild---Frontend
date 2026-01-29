import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProduitsPublic, getCategoriesPublic } from "../../Api/api";

// fonction pour créer le slug
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [categories, setCategories] = useState(["Tous"]);
  const [products, setProducts] = useState([]);
  const [categoryMap, setCategoryMap] = useState({}); // map id => name

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Produits
        const prodRes = await getProduitsPublic();
        const produits = prodRes.data.produits.map((p) => ({
          ...p,
          img: `http://127.0.0.1:8000/storage/${p.img}`,
        }));
        setProducts(produits);

        // Catégories
        const catRes = await getCategoriesPublic();
        const cats = catRes.data.categories;
        const catNames = cats.map((c) => c.name);
        setCategories(["Tous", ...catNames]);

        // Map id => name pour le filtrage
        const map = {};
        cats.forEach((c) => (map[c.id] = c.name));
        setCategoryMap(map);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  // Filtrer produits selon category_id
  const filteredProducts =
    selectedCategory === "Tous"
      ? products
      : products.filter((p) => categoryMap[p.category_id] === selectedCategory);

  return (
    <div className="products-page">
      {/* Hero */}
      <div className="products-hero">
        <h1>Nos Produits</h1>
      </div>

      {/* Filtre catégories */}
      <div className="categories-filter">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Produits */}
      <div className="products-container">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-img">
              <img src={product.img} alt={product.name} />
            </div>

            <h3>{product.name}</h3>
            <p className="product-desc">{product.description}</p>

            {/* Bouton centré et grand sur mobile */}
            <div className="product-actions">
              <Link
                to={`/product/${slugify(product.name)}/${product.id}`}
                style={{ width: "100%" }}
              >
                <button className="details-btn">
                  Demander un devis
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Products;
