import React from "react";

export default function HomeVitrine() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <header className="max-w-5xl mx-auto w-full p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">AV</div>
          <div>
            <h1 className="text-xl font-semibold">AmplifyVids</h1>
            <p className="text-sm text-gray-500">Transformez vos vidéos YouTube en revenus multiplateformes</p>
          </div>
        </div>
        <nav className="space-x-4">
          <a href="#how" className="text-sm hover:underline">Comment</a>
          <a href="#why" className="text-sm hover:underline">Pourquoi nous</a>
          <a href="#contact" className="text-sm font-medium bg-black text-white px-4 py-2 rounded-md">Contact</a>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        <section className="bg-white rounded-2xl shadow p-10 mb-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Faites exploser vos revenus hors YouTube — sans travailler plus</h2>
              <p className="mt-4 text-gray-600">Nous adaptons vos vidéos YouTube pour TikTok, Instagram, Facebook et Snapchat : format, durée, sous-titres, hooks — tout pour performer selon les codes de chaque plateforme.</p>

              <div className="mt-6 flex gap-3">
                <a href="mailto:hello@amplifyvids.co" className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-md font-medium">Envoyer un mail</a>
                <a href="https://wa.me/212600000000" className="inline-block border border-gray-200 px-5 py-3 rounded-md">Message WhatsApp</a>
              </div>
            </div>

            <div className="mt-8 md:mt-0">
              <div className="w-80 h-44 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Exemples d'adaptations (aperçu)</div>
            </div>
          </div>
        </section>

        <section id="how" className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Comment ça marche</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold">1 — Vous créez</h4>
              <p className="mt-2 text-gray-600 text-sm">Continuez votre calendrier YouTube comme d'habitude. Aucun changement dans votre production.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold">2 — Nous adaptons</h4>
              <p className="mt-2 text-gray-600 text-sm">Redécoupage, ré-édition, sous-titres, thumbnails, hooks, optimisation SEO et A/B testing.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold">3 — Vous monétisez</h4>
              <p className="mt-2 text-gray-600 text-sm">Pages propriété de la société, revenus partagés (ex : 50/50). Option d'achat des pages en cas de rupture de contrat.</p>
            </div>
          </div>
        </section>

        <section id="why" className="mb-8 bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">Pourquoi nous ?</h3>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <p className="text-gray-700">Expérience directe avec des portefeuilles de créateurs internationaux de premier plan (exemples : MrBeast, Patrick Star, Brad Mondo, Bailey Sarian) — expertise prouvée en adaptation cross-platform.</p>
            </div>
            <div className="w-72">
              <ul className="space-y-3 text-sm text-gray-600">
                <li>✅ Setup complet : pages, publication, optimisation</li>
                <li>✅ Reporting mensuel détaillé</li>
                <li>✅ Petite structure agile — service personnalisé</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Tarifs & modèle</h3>
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-700">Modèle de partage des revenus — exemple courant : 50/50 (à négocier selon performance et volume). Options sur-mesure pour créateurs avec audience importante.</p>
          </div>
        </section>

        <section id="contact" className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">Contact</h3>
          <p className="text-gray-700">Prêt à tester ? Réservons un créneau pour discuter du pilote.</p>
          <div className="mt-4 flex gap-3">
            <a href="mailto:hello@amplifyvids.co" className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-md font-medium">hello@amplifyvids.co</a>
            <a href="https://wa.me/212600000000" className="inline-block border border-gray-200 px-5 py-3 rounded-md">WhatsApp</a>
          </div>
        </section>

      </main>

      <footer className="w-full border-t py-6 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-sm text-gray-500 flex justify-between">
          <div>© {new Date().getFullYear()} AmplifyVids</div>
          <div>Fait au Maroc • SARL-AU</div>
        </div>
      </footer>
    </div>
  );
}
