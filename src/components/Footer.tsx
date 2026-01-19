import { Shield, Heart, Phone, ExternalLink, AlertTriangle, Award, CheckCircle } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'ANJ', url: 'https://www.arjel.fr', icon: Shield },
    { name: 'SOS Joueurs', url: 'https://www.sosjoueurs.org/', icon: Heart },
    { name: 'eCOGRA', url: 'https://ecogra.org/', icon: CheckCircle },
    { name: 'Addictions France', url: 'https://addictions-france.org/', icon: Award },
    { name: 'Ministère Économie', url: 'https://www.economie.gouv.fr/', icon: Shield },
    { name: 'GamCare', url: 'https://www.gamcare.com', icon: Heart }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-red-600 py-6 px-4 transform -rotate-0.5">
        <div className="max-w-7xl mx-auto transform rotate-0.5">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-full p-2 animate-pulse">
                <AlertTriangle className="text-red-600" size={28} />
              </div>
              <div>
                <p className="text-xl font-bold text-white">
                  Jouer comporte des risques : dépendance, isolement, endettement
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="flex items-center gap-2 bg-white text-red-600 px-4 py-2 rounded-lg font-bold">
                <Phone size={20} />
                <span>09 74 75 13 13</span>
              </div>
              <a
                href="https://www.sosjoueurs.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-yellow-300 font-semibold underline"
              >
                www.sosjoueurs.org
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="transform -rotate-0.5">
            <h3 className="text-lg font-bold mb-4 text-cyan-400">Organismes Officiels</h3>
            <div className="space-y-3">
              {links.slice(0, 3).map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                  >
                    <Icon size={18} />
                    <span>{link.name}</span>
                    <ExternalLink size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="transform rotate-0.5">
            <h3 className="text-lg font-bold mb-4 text-cyan-400">Aide & Prévention</h3>
            <div className="space-y-3">
              {links.slice(3).map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                  >
                    <Icon size={18} />
                    <span>{link.name}</span>
                    <ExternalLink size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="transform -rotate-0.5">
            <h3 className="text-lg font-bold mb-4 text-cyan-400">Certifications</h3>
            <div className="flex flex-wrap gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-600 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="bg-white text-blue-600 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    18
                  </div>
                  <span className="text-xs font-semibold">+</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-3 rounded-lg flex items-center gap-2">
                <Heart size={20} />
                <span className="text-xs font-bold">Jeu<br/>Responsable</span>
              </div>
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-lg flex items-center gap-2">
                <Shield size={20} />
                <span className="text-xs font-bold">ANJ</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="bg-gray-800 p-6 rounded-2xl border-2 border-gray-700 transform rotate-0.5 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-bold text-yellow-400 mb-2">Mention Légale Importante</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Ce site ne propose aucun jeu et aucune transaction financière.
                  Il s'agit d'une vitrine éditoriale indépendante présentant des opérateurs agréés par l'Autorité Nationale des Jeux (ANJ).
                  Toute activité de jeu doit se faire exclusivement sur les plateformes officielles des opérateurs.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 text-sm">
            <p className="mb-2">
              © {currentYear} zenigamespot.com - Vitrine éditoriale indépendante - Tous droits réservés
            </p>
            <p className="text-xs mb-2">
              Contact : <a href="mailto:contact@zenigamespot.com" className="text-cyan-400 hover:text-cyan-300">contact@zenigamespot.com</a>
            </p>
            <p className="text-xs">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
