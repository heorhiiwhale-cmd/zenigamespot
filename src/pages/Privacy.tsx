import { Shield, Eye, Lock, Database, UserCheck, FileText } from 'lucide-react';

export function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12 transform rotate-0.5">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="text-purple-600" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Politique de Confidentialité
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Protection de vos données personnelles et respect du RGPD
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-purple-200 transform -rotate-0.5">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="text-purple-600" size={32} />
              <h2 className="text-3xl font-bold text-gray-900">Introduction</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              La protection de vos données personnelles est une priorité absolue. Cette politique de confidentialité
              explique comment nous collectons, utilisons et protégeons vos informations conformément au Règlement
              Général sur la Protection des Données (RGPD).
            </p>
            <p className="text-gray-700 leading-relaxed">
              Ce site étant une vitrine éditoriale sans service de jeu ni transaction, la collecte de données
              personnelles est <strong>minimale</strong> et limitée au strict nécessaire pour le fonctionnement du site.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-blue-200 transform rotate-0.5">
            <div className="flex items-center gap-3 mb-4">
              <Database className="text-blue-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-900">Données Collectées</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-bold text-gray-900 mb-2">Données de Navigation</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Lors de votre visite, des informations techniques peuvent être collectées automatiquement :
                  adresse IP, type de navigateur, système d'exploitation, pages consultées, durée de visite.
                  Ces données sont utilisées uniquement à des fins statistiques anonymes.
                </p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-lg border border-emerald-200">
                <h3 className="font-bold text-gray-900 mb-2">Cookies</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Le site peut utiliser des cookies techniques nécessaires au bon fonctionnement et des cookies
                  analytiques pour améliorer l'expérience utilisateur. Vous pouvez gérer vos préférences de cookies
                  via votre navigateur.
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                <h3 className="font-bold text-gray-900 mb-2">Absence de Données Sensibles</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  <strong>Important :</strong> Ce site ne collecte aucune donnée financière, aucun identifiant
                  de compte de jeu, aucune information de paiement. Aucune inscription n'est requise pour consulter
                  le contenu.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-emerald-200 transform -rotate-0.5">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="text-emerald-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-900">Utilisation des Données</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Les données collectées sont utilisées exclusivement pour :
            </p>
            <ul className="space-y-2">
              {[
                'Assurer le fonctionnement technique du site',
                'Améliorer l\'expérience utilisateur et la navigation',
                'Analyser l\'audience de manière anonyme',
                'Garantir la sécurité du site et prévenir les abus',
                'Respecter nos obligations légales'
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-700">
                  <span className="text-emerald-600 font-bold mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-orange-200 transform rotate-0.5">
            <div className="flex items-center gap-3 mb-4">
              <UserCheck className="text-orange-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-900">Vos Droits RGPD</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'Droit d\'accès', desc: 'Obtenir une copie de vos données personnelles' },
                { title: 'Droit de rectification', desc: 'Corriger des données inexactes ou incomplètes' },
                { title: 'Droit à l\'effacement', desc: 'Demander la suppression de vos données' },
                { title: 'Droit d\'opposition', desc: 'Vous opposer au traitement de vos données' },
                { title: 'Droit à la limitation', desc: 'Limiter le traitement de vos données' },
                { title: 'Droit à la portabilité', desc: 'Recevoir vos données dans un format structuré' }
              ].map((right, index) => (
                <div key={index} className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-200">
                  <h3 className="font-bold text-gray-900 mb-1">{right.title}</h3>
                  <p className="text-sm text-gray-700">{right.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-red-200 transform -rotate-0.5">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="text-red-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-900">Sécurité des Données</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger
              vos données contre tout accès non autorisé, altération, divulgation ou destruction :
            </p>
            <div className="space-y-2">
              {[
                'Chiffrement des communications (protocole HTTPS)',
                'Sécurisation des serveurs et des bases de données',
                'Accès restreint aux données à caractère personnel',
                'Surveillance continue des systèmes',
                'Mise à jour régulière des protocoles de sécurité'
              ].map((measure, index) => (
                <div key={index} className="flex items-start gap-2">
                  <Lock className="text-red-600 flex-shrink-0 mt-1" size={16} />
                  <span className="text-gray-700 text-sm">{measure}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-purple-200 transform rotate-0.5">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Conservation des Données</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Les données de navigation sont conservées pour une durée limitée, généralement de 13 mois maximum.
              Les données anonymisées à des fins statistiques peuvent être conservées pour une durée plus longue.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Aucune donnée personnelle identifiable n'est conservée au-delà de la durée strictement nécessaire
              aux finalités pour lesquelles elles ont été collectées.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-blue-200 transform -rotate-0.5">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Partage des Données</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers à des fins
              commerciales.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Les données peuvent être partagées uniquement dans les cas suivants : obligation légale,
              protection de nos droits, prestataires techniques (sous contrat strict de confidentialité),
              ou avec votre consentement explicite.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-emerald-200 transform rotate-0.5">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact & Réclamation</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Pour exercer vos droits ou pour toute question concernant le traitement de vos données personnelles,
              vous pouvez nous contacter à : <a href="mailto:contact@zenigamespot.com" className="text-blue-600 hover:underline font-bold">contact@zenigamespot.com</a>
            </p>
            <p className="text-gray-700 leading-relaxed">
              Si vous estimez que vos droits ne sont pas respectés, vous avez le droit d'introduire une réclamation
              auprès de la CNIL (Commission Nationale de l'Informatique et des Libertés) : <strong>www.cnil.fr</strong>
            </p>
          </div>
        </div>

        <div className="mt-8 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg transform -rotate-0.5">
          <p className="text-sm text-gray-700">
            <strong>Dernière mise à jour de la politique de confidentialité :</strong> {new Date().toLocaleDateString('fr-FR', {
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
