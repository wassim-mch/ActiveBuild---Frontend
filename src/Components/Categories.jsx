import React, { useEffect, useState } from "react";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/categories")
      .then((res) => res.json())
      .then((data) => {
        console.log("data from API:", data);
        setCategories(Array.isArray(data.categories) ? data.categories : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur chargement catégories:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-5">Chargement...</p>;
  }

  return (
    <section className="categories-section">
      <h2 className="categories-title">Nos catégories</h2>

      <div className="categories-grid">
        {categories.map((cat) => (
          <div className="category-card" key={cat.id}>
            <div className="category-img">
              <img
                src={`http://localhost:8000/storage/${cat.img}`} // backend = 'img'
                alt={cat.name} // backend = 'name'
              />
            </div>
            <h4>{cat.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
