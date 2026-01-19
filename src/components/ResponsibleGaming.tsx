import { Heart, Phone, ExternalLink, Shield, AlertCircle } from 'lucide-react';

export function ResponsibleGaming() {
  const resources = [
    {
      name: 'SOS Joueurs',
      phone: '09 74 75 13 13',
      url: 'https://www.sosjoueurs.org/',
      description: 'Association d\'aide aux joueurs en difficulté'
    },
    {
      name: 'GamCare',
      url: 'https://www.gamcare.com',
      description: 'Support et conseil pour le jeu responsable'
    },
    {
      name: 'Addictions France',
      url: 'https://addictions-france.org/',
      description: 'Prévention et accompagnement des addictions'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      <div className="max-w-6xl mx-auto">
        <div className="transform -rotate-1 bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-red-300">
          <div className="transform rotate-1">
            <div className="flex items-center gap-4 mb-8 justify-center">
              <div className="bg-gradient-to-br from-red-500 to-orange-500 p-4 rounded-2xl transform -rotate-12 animate-pulse">
                <AlertCircle className="text-white" size={36} />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 text-center">
                Jeu Responsable
              </h2>
              <div className="bg-gradient-to-br from-red-500 to-orange-500 p-4 rounded-2xl transform rotate-12 animate-pulse">
                <Heart className="text-white" size={36} />
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-100 to-orange-100 border-4 border-red-400 rounded-2xl p-8 mb-8 transform rotate-0.5">
              <p className="text-xl md:text-2xl text-center text-gray-900 font-bold leading-relaxed mb-4">
                Le jeu comporte des risques : isolement, endettement, dépendance.
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-6">
                <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-lg transform -rotate-1">
                  <Phone className="text-red-600" size={28} />
                  <div>
                    <p className="text-sm text-gray-600">Appelez le</p>
                    <p className="text-2xl font-bold text-red-600">09 74 75 13 13</p>
                    <p className="text-xs text-gray-500">(appel non surtaxé)</p>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-gray-700 font-medium">ou consultez</p>
                  <a
                    href="https://www.sosjoueurs.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 font-bold text-lg hover:underline"
                  >
                    www.sosjoueurs.org
                  </a>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {resources.map((resource, index) => {
                const rotations = ['rotate-1', '-rotate-1', 'rotate-0.5'];
                return (
                  <div
                    key={index}
                    className={`bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200 transform ${rotations[index]} hover:scale-105 transition-transform shadow-lg`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="text-blue-600" size={24} />
                      <h3 className="font-bold text-lg text-gray-900">{resource.name}</h3>
                    </div>
                    {resource.phone && (
                      <p className="text-2xl font-bold text-blue-600 mb-2">{resource.phone}</p>
                    )}
                    <p className="text-sm text-gray-700 mb-4">{resource.description}</p>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold text-sm"
                    >
                      Visiter le site
                      <ExternalLink size={16} />
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-2xl transform -rotate-0.5">
              <h3 className="font-bold text-lg text-gray-900 mb-3">Signes d'alerte</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Augmentation progressive du temps et des montants consacrés au jeu</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Difficulté à contrôler ou arrêter l'activité de jeu</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Problèmes financiers, familiaux ou professionnels liés au jeu</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>Préoccupation constante par le jeu et les prochaines sessions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
