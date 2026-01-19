import { Shield, Award, Heart, Lock, CheckCircle } from 'lucide-react';

export function Certifications() {
  const certifications = [
    { name: 'ANJ', icon: Shield, color: 'from-blue-500 to-blue-600', description: 'Autorité Nationale des Jeux' },
    { name: 'eCOGRA', icon: CheckCircle, color: 'from-emerald-500 to-teal-600', description: 'Certification internationale' },
    { name: 'GamCare', icon: Heart, color: 'from-pink-500 to-rose-600', description: 'Jeu responsable' },
    { name: 'Addictions France', icon: Award, color: 'from-purple-500 to-indigo-600', description: 'Prévention et aide' },
    { name: 'Sécurité numérique', icon: Lock, color: 'from-orange-500 to-red-600', description: 'Protection des données' }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 transform -rotate-0.5">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Certifications & Organismes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Les plateformes présentées sont conformes aux exigences des autorités et organismes de régulation
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            const rotations = ['rotate-2', '-rotate-1', 'rotate-1', '-rotate-2', 'rotate-0.5'];
            const rotation = rotations[index % rotations.length];

            return (
              <div
                key={index}
                className={`transform ${rotation} hover:scale-110 transition-transform duration-300`}
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-blue-200 h-full flex flex-col items-center text-center">
                  <div className={`bg-gradient-to-br ${cert.color} p-4 rounded-xl mb-4 transform -rotate-6`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{cert.name}</h3>
                  <p className="text-xs text-gray-600">{cert.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
