import { useState } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = ["Informatique", "Périphériques", "Accessoires"];

const formatPrix = (n) => `${n.toLocaleString("fr-FR")} FCFA`;

const formVide = { nom: "", categorie: CATEGORIES[0], prix: "", description: "" };

export default function Catalogue({ produits, setProduits }) {
  const [modalOuvert, setModalOuvert] = useState(false);
  const [form, setForm] = useState(formVide);

  const changer = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const fermer = () => {
    setModalOuvert(false);
    setForm(formVide);
  };

  const enregistrer = (e) => {
    e.preventDefault();
    if (!form.nom.trim() || !form.prix) return;

    setProduits([
      ...produits,
      {
        id: Date.now(),
        categorie: form.categorie.toUpperCase(),
        nom: form.nom.trim(),
        prix: Number(form.prix),
        description: form.description.trim(),
      },
    ]);
    fermer();
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-3xl font-bold text-slate-900">Notre Catalogue</h1>
        <button
          onClick={() => setModalOuvert(true)}
          className="bg-green-600 text-white rounded-md px-4 py-2 font-medium hover:bg-green-700 transition"
        >
          + Nouvel article
        </button>
      </div>

      <p className="text-slate-600 mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {produits.map((p) => (
          <div
            key={p.id}
            className="rounded-lg border border-slate-200 p-5 flex flex-col gap-2 hover:shadow-md transition"
          >
            <span className="text-xs font-semibold tracking-wide text-green-600">
              {p.categorie}
            </span>
            <h6 className="text-lg font-semibold text-slate-900">{p.nom}</h6>
            <p className="text-slate-700 font-medium">{formatPrix(p.prix)}</p>
            <Link
              to={`/catalogue/${p.id}`}
              className="mt-auto bg-black text-white text-center rounded-md py-2 hover:bg-slate-700 transition"
            >
              Voir les détails
            </Link>
          </div>
        ))}
      </div>

      {modalOuvert && (
        <div
          className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50"
          onClick={fermer}
        >
          <form
            onSubmit={enregistrer}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-lg rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Ajouter un nouvel article
            </h2>

            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nom de l'article
            </label>
            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={changer}
              className="w-full border border-slate-300 rounded-md px-3 py-2 mb-5 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />

            <label className="block text-sm font-medium text-slate-700 mb-1">
              Catégorie
            </label>
            <select
              name="categorie"
              value={form.categorie}
              onChange={changer}
              className="w-full border border-slate-300 rounded-md px-3 py-2 mb-5 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <label className="block text-sm font-medium text-slate-700 mb-1">
              Prix (en FCFA)
            </label>
            <input
              type="number"
              name="prix"
              min="0"
              placeholder="Ex: 15000"
              value={form.prix}
              onChange={changer}
              className="w-full border border-slate-300 rounded-md px-3 py-2 mb-5 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />

            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows="4"
              placeholder="Caractéristiques principales..."
              value={form.description}
              onChange={changer}
              className="w-full border border-slate-300 rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <div className="flex justify-end items-center gap-4">
              <button
                type="button"
                onClick={fermer}
                className="text-slate-600 hover:text-slate-900"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white rounded-md px-5 py-2 font-medium hover:bg-green-700 transition"
              >
                Enregistrer l'article
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}