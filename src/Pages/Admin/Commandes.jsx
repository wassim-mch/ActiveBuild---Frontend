import { useEffect, useState } from "react";
import api, { getCommandes } from "../../Api/api";

export default function Commandes() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Charger les commandes
  const fetchCommandes = async () => {
    try {
      setLoading(true);
      setMessage("");
      const res = await getCommandes();
      setCommandes(res.data.commandes || []);
    } catch (err) {
      console.error(err);
      setMessage("Impossible de charger les commandes ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommandes();
  }, []);

  // Ouvrir PDF du bon de fabrication
  const openPdf = async (id) => {
  try {
    const res = await api.get(`/admin/bon-fabrication/${id}/pdf`, {
      responseType: "blob",
    });

    const file = new Blob([res.data], { type: "application/pdf" });
    const fileURL = URL.createObjectURL(file);

    window.open(fileURL);
  } catch (err) {
    console.error(err);
    alert("Erreur lors de l'ouverture du PDF ❌");
  }
};


  // Changer le statut d'une commande
  const updateCommandeStatus = async (id, newStatus) => {
    if (!window.confirm(`Voulez-vous vraiment passer la commande à "${newStatus}" ?`)) return;
    try {
      setLoading(true);
      setMessage("");
      await api.put(`/admin/commandes/${id}`, { status: newStatus });
      fetchCommandes();
      setMessage(`Commande mise à jour ✅`);
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de la mise à jour de la commande ❌");
    } finally {
      setLoading(false);
    }
  };

  // Couleur selon le statut
  const statusColor = (status) => {
    if (status === "en fabrication") return "text-warning";
    if (status === "terminée") return "text-success";
    return "";
  };

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Gestion des commandes</h3>

      {message && <div className="alert alert-info">{message}</div>}
      {loading && <p>Chargement...</p>}

      <div className="card shadow-sm">
        <div className="card-body">

          <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
            <table className="table table-hover align-middle">
              <thead className="table-light sticky-top">
                <tr>
                  <th>#</th>
                  <th>Client</th>
                  <th>Produit</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {commandes.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">Aucune commande</td>
                  </tr>
                ) : (
                  commandes.map((c, index) => (
                    <tr key={c.id}>
                      <td>{index + 1}</td>
                      <td>{c.devis?.name}</td>
                      <td>{c.devis?.type}</td>
                      <td className={statusColor(c.status)}>{c.status}</td>
                      <td>
                        {/* PDF si bon de fabrication existe */}
                        {c.bon_fabrication ? (
                          <button
                            className="btn btn-sm btn-primary me-2"
                            onClick={() => openPdf(c.bon_fabrication.id)}
                          >
                            PDF
                          </button>
                        ) : (
                          <span className="text-muted me-2">PDF non disponible</span>
                        )}

                        {/* Bouton "Terminer" si en fabrication */}
                        {c.status === "en fabrication" && (
                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => updateCommandeStatus(c.id, "terminée")}
                          >
                            Terminer
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
