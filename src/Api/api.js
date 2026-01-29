import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
/* ==================== Profil Admin ==================== */
export const getAdminProfile = () => api.get("/admin/profile");
export const updateAdminProfile = (data) => api.put("/admin/profile", data);

/* ==================== Categories ==================== */
export const getCategories = () => api.get("/admin/categories");
export const getCategory = (id) => api.get(`/admin/categories/${id}`);
export const createCategory = (data) => api.post("/admin/categories", data);
export const updateCategory = (id, data) =>
  api.put(`/admin/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/admin/categories/${id}`);
export const getCategoriesPublic = () => api.get("/categories");

/* ==================== Produits ==================== */
export const getProduits = () => api.get("/admin/produits");
export const getProduit = (id) => api.get(`/admin/produits/${id}`);
export const createProduit = (data) => api.post("/admin/produits", data);
export const updateProduit = (id, data) => api.put(`/admin/produits/${id}`, data);
export const deleteProduit = (id) => api.delete(`/admin/produits/${id}`);
/* ==================== Produits PUBLIC ==================== */
export const getProduitsPublic = () => api.get("/produits");
export const getProduitPublic = (id) => api.get(`/produits/${id}`);

/* ==================== Devis ==================== */
export const getDevis = () => api.get("/admin/devis");
export const getDevi = (id) => api.get(`/admin/devis/${id}`);
export const createDevis = (data) => api.post("/devis", data); // client submit
export const updateDevis = (id, data) => api.put(`/admin/devis/${id}`, data); // admin update status
export const deleteDevis = (id) => api.delete(`/admin/devis/${id}`);
export const confirmerDevis = (id) => api.post(`/admin/devis/${id}/confirmer`);
export const genererPdfDevis = (id) => api.get(`/admin/devis/${id}/pdf`, { responseType: 'blob' });

/* ==================== Commandes ==================== */
export const getCommandes = () => api.get("/admin/commandes");
export const getCommande = (id) => api.get(`/admin/commandes/${id}`);
export const createCommande = (data) => api.post("/admin/commandes", data);
export const updateCommande = (id, data) => api.put(`/admin/commandes/${id}`, data);
export const deleteCommande = (id) => api.delete(`/admin/commandes/${id}`);

/* ==================== Bon de fabrication ==================== */
export const getBonFabrication = (id) => api.get(`/admin/bon-fabrication/${id}/pdf`, { responseType: 'blob' });

export default api;
