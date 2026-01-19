import { FileText, Shield, Search, TrendingUp } from 'lucide-react';

export function EditorialIntro() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="transform -rotate-1 bg-white rounded-3xl shadow-xl p-8 md:p-12 border-2 border-blue-100">
          <div className="transform rotate-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl transform -rotate-6">
                <FileText className="text-white" size={28} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Une vitrine éditoriale indépendante
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-200 transform rotate-0.5">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="text-blue-600" size={24} />
                  <h3 className="font-bold text-lg text-gray-800">Aucune Transaction</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Ce site ne propose <strong>aucun jeu en ligne</strong> ni aucune transaction financière.
                  Il s'agit exclusivement d'une plateforme d'information et de comparaison indépendante.
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border border-emerald-200 transform -rotate-0.5">
                <div className="flex items-center gap-2 mb-3">
                  <Search className="text-emerald-600" size={24} />
                  <h3 className="font-bold text-lg text-gray-800">Comparaison Objective</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Nous analysons et comparons les opérateurs agréés par l'<strong>Autorité Nationale des Jeux</strong> (ANJ)
                  selon des critères rigoureux et transparents.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 p-6 rounded-2xl border-2 border-purple-200 transform rotate-0.5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="text-purple-600" size={24} />
                <h3 className="font-bold text-xl text-gray-800">Notre Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Notre équipe éditoriale vous présente une sélection d'opérateurs légaux proposant :
              </p>
              <ul className="grid md:grid-cols-3 gap-3">
                {['Paris sportifs', 'Poker en ligne', 'Loteries autorisées'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                    <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                    <span className="font-medium text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl transform -rotate-0.5">
              <p className="text-sm text-gray-700 italic">
                <strong>Indépendance éditoriale :</strong> Ce site fonctionne de manière totalement autonome.
                Nos analyses sont basées uniquement sur des critères objectifs d'ergonomie, de sécurité et de conformité réglementaire.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
