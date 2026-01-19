import { Scale, Building, Mail, Phone } from 'lucide-react';

export function LegalNotice() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12 transform -rotate-0.5">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Scale className="text-blue-600" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Mentions Légales
            </h1>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-200 transform rotate-0.5 mb-8">
          <div className="space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Building className="text-blue-600" size={28} />
                <h2 className="text-2xl font-bold text-gray-900">Éditeur du Site</h2>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
                <p className="text-gray-700 mb-2">
                  <strong>Nom du site :</strong> zenigamespot.com
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>URL :</strong> https://zenigamespot.com
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Raison sociale :</strong> Vitrine Éditoriale Indépendante
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Forme juridique :</strong> Site éditorial informatif
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Objet :</strong> Information et comparaison des opérateurs de jeux en ligne agréés ANJ
                </p>
                <p className="text-gray-700">
                  <strong>Hébergement :</strong> Services d'hébergement cloud sécurisés
                </p>
              </div>
            </section>

            <section className="transform -rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Nature du Site</h2>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Ce site web est une <strong>vitrine éditoriale indépendante</strong> à caractère purement informatif.
                  Il ne propose aucun service de jeu en ligne, aucune transaction financière, ni aucune activité
                  commerciale liée aux jeux d'argent.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  L'objectif du site est de présenter et comparer les opérateurs légalement agréés par l'Autorité
                  Nationale des Jeux (ANJ) selon des critères objectifs et transparents.
                </p>
              </div>
            </section>

            <section className="transform rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Propriété Intellectuelle</h2>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-emerald-200">
                <p className="text-gray-700 leading-relaxed mb-4">
                  L'ensemble des contenus présents sur ce site (textes, images, graphismes, logos, icônes, etc.)
                  est protégé par le droit d'auteur et la propriété intellectuelle.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Toute reproduction, représentation, modification ou exploitation non autorisée du contenu
                  est strictement interdite et constituerait une contrefaçon sanctionnée par le Code de la
                  propriété intellectuelle.
                </p>
              </div>
            </section>

            <section className="transform -rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Responsabilité</h2>
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-xl border-2 border-orange-200">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Les informations diffusées sur ce site sont fournies à titre informatif et éditorial.
                  Bien que nous nous efforcions de maintenir l'exactitude des données, nous ne pouvons
                  garantir l'absence d'erreurs ou d'omissions.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  L'utilisation des informations présentes sur ce site se fait sous la seule responsabilité
                  de l'utilisateur. Nous ne saurions être tenus responsables de tout dommage direct ou indirect
                  résultant de l'accès au site ou de l'utilisation des informations qu'il contient.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Les liens vers des sites tiers sont fournis à titre informatif. Nous n'exerçons aucun contrôle
                  sur ces sites et déclinons toute responsabilité quant à leur contenu.
                </p>
              </div>
            </section>

            <section className="transform rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation de Responsabilité</h2>
              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-xl border-2 border-red-200">
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Important :</strong> Ce site ne propose aucun jeu d'argent, pari ou loterie.
                  Toute activité de jeu doit être effectuée directement sur les plateformes officielles
                  des opérateurs agréés.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Le jeu comporte des risques : dépendance, endettement, isolement. Si vous ou un proche
                  rencontrez des difficultés liées au jeu, contactez le <strong>09 74 75 13 13</strong> (appel non surtaxé)
                  ou consultez www.sosjoueurs.org.
                </p>
              </div>
            </section>

            <section className="transform -rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="text-blue-600" size={20} />
                    <span className="text-gray-700">Pour toute question : <a href="mailto:contact@zenigamespot.com" className="text-blue-600 hover:underline">contact@zenigamespot.com</a></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-blue-600" size={20} />
                    <span className="text-gray-700">Support technique disponible</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="transform rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Droit Applicable</h2>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl border-2 border-gray-300">
                <p className="text-gray-700 leading-relaxed">
                  Les présentes mentions légales sont régies par le droit français. Tout litige relatif à
                  l'utilisation du site sera soumis à la compétence exclusive des tribunaux français.
                </p>
              </div>
            </section>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg transform -rotate-0.5">
          <p className="text-sm text-gray-700">
            <strong>Dernière mise à jour des mentions légales :</strong> {new Date().toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
