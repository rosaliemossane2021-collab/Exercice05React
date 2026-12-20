import { Link, useParams } from "react-router-dom";

const formatPrix = (n) => `${n.toLocaleString("fr-FR")} FCFA`;

export default function DetailProduit({ produits }) {
  const { id } = useParams();
  const produit = produits.find((p) => p.id === Number(id));

  if (!produit) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <p className="text-slate-600 mb-4">Article introuvable.</p>
        <Link to="/catalogue" className="text-green-700 font-medium hover:underline">
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <span className="inline-block bg-green-50 text-green-700 text-xs font-semibold tracking-wide rounded-full px-3 py-1 mb-4">
        {produit.categorie}
      </span>

      <h1 className="text-3xl font-bold text-slate-900 mb-2">{produit.nom}</h1>
      <p className="text-2xl font-semibold text-green-600 mb-6">
        {formatPrix(produit.prix)}
      </p>

      <hr className="border-slate-200 mb-6" />

      <p className="text-slate-600 mb-8">
        {produit.description || "Aucune description pour cet article."}
      </p>

      <Link to="/catalogue" className="text-green-700 font-medium hover:underline">
        ← Retour au catalogue
      </Link>
    </div>
  );
}