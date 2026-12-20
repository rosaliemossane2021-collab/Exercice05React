import { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Accueil from "./page/Accueil";
import Catalogue from "./page/Catalogue";
import DetailProduit from "./page/DetailProduit";
import Contact from "./page/Contact";

const produitsInitiaux = [
  {
    id: 1,
    categorie: "INFORMATIQUE",
    nom: "Ordinateur Portable Pro 14",
    prix: 450000,
    description: "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement.",
  },
  {
    id: 2,
    categorie: "PÉRIPHÉRIQUES",
    description: "Dalle IPS 4K, angles de vision larges et couleurs précises.",
  },
  {
    id: 3,
    categorie: "ACCESSOIRES",
    nom: "Clavier Mécanique sans Fil",
    prix: 45000,
    description: "Connexion Bluetooth, touches mécaniques et batterie longue durée.",
  },
];

export default function App() {
  // Au démarrage : on relit les produits sauvegardés, sinon on prend ceux de départ
  const [produits, setProduits] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem("produits");
      return sauvegarde ? JSON.parse(sauvegarde) : produitsInitiaux;
    } catch {
      return produitsInitiaux;
    }
  });

  // À chaque changement de la liste : on la sauvegarde
  useEffect(() => {
    localStorage.setItem("produits", JSON.stringify(produits));
  }, [produits]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex gap-6">
              <Link to="/">Accueil</Link>
              <Link to="/catalogue">Catalogue</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-5 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route
              path="/catalogue"
              element={<Catalogue produits={produits} setProduits={setProduits} />}
            />
            <Route
              path="/catalogue/:id"
              element={<DetailProduit produits={produits} />}
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}