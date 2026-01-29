import { useEffect, useState } from "react";
import { getDevis, confirmerDevis, updateDevis } from "../../Api/api";

export default function Devis() {
  const [devis, setDevis] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchDevis = async () => {
    try {
      setLoading(true);
      const res = await getDevis();
      setDevis(res.data.devis || []);
    } catch (err) {
      console.error(err);
      setMessage("Impossible de charger les devis ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevis();
  }, []);

  const updateStatus = async (id, status) => {
    if (!window.confirm(`Voulez-vous vraiment ${status} ce devis ?`)) return;

    try {
      setLoading(true);
      setMessage("");

      if (status === "confirmer") {
        const res = await confirmerDevis(id);
        console.log("Commande créée :", res.data.commande);
      } else {
        await updateDevis(id, { status });
      }

      await fetchDevis();
      setMessage(`Devis ${status} avec succès ✅`);
    } catch (err) {
      console.error(err);
      setMessage("Erreur lors de l'opération ❌");
    } finally {
      setLoading(false);
    }
  };

  const statusClass = (status) => {
    if (status === "en attente") return "text-warning";
    if (status === "confirmer") return "text-success";
    if (status === "annuler") return "text-danger";
    return "";
  };

  return (
    <div className="container-fluid">
      <h3 className="mb-4">Gestion des devis</h3>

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
                  <th>Téléphone</th>
                  <th>Produit</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {devis.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">Aucun devis</td>
                  </tr>
                ) : (
                  devis.map((d, index) => (
                    <tr key={d.id}>
                      <td>{index + 1}</td>
                      <td>{d.name}</td>
                      <td>{d.phone}</td>
                      <td>{d.type}</td>
                      <td className={statusClass(d.status)}>{d.status}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger me-2"
                          disabled={d.status !== "en attente"}
                          onClick={() => updateStatus(d.id, "annuler")}
                        >
                          Annuler
                        </button>

                        <button
                          className="btn btn-sm btn-success"
                          disabled={d.status !== "en attente"}
                          onClick={() => updateStatus(d.id, "confirmer")}
                        >
                          Confirmer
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
    </div>
  );
}
