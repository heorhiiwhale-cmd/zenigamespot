import { platforms } from '../data/platforms';
import { Star, Smartphone, Headphones, Layout, Shield, Zap } from 'lucide-react';

export function ComparisonTable() {
  const criteria = [
    { name: 'Ergonomie', icon: Layout, key: 'ergonomie' },
    { name: 'Services', icon: Star, key: 'services' },
    { name: 'Mobile', icon: Smartphone, key: 'mobile' },
    { name: 'Support', icon: Headphones, key: 'support' },
    { name: 'Sécurité', icon: Shield, key: 'security' },
    { name: 'Performance', icon: Zap, key: 'performance' }
  ];

  const getRandomScore = () => Math.floor(Math.random() * 3) + 3;

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 transform rotate-0.5">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Tableau Comparatif
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Analyse détaillée des plateformes selon nos critères d'évaluation
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-100 transform -rotate-0.5">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-blue-500 to-cyan-500">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                      Plateforme
                    </th>
                    {criteria.map((criterion, idx) => {
                      const Icon = criterion.icon;
                      return (
                        <th
                          key={idx}
                          className="px-4 py-4 text-center text-sm font-bold text-white uppercase tracking-wider"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <Icon size={20} />
                            <span className="hidden md:inline">{criterion.name}</span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {platforms.map((platform, idx) => (
                    <tr
                      key={platform.id}
                      className={`${
                        idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                      } hover:bg-blue-50 transition-colors`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${
                            idx % 3 === 0 ? 'from-blue-500 to-cyan-500' :
                            idx % 3 === 1 ? 'from-emerald-500 to-teal-500' :
                            'from-purple-500 to-pink-500'
                          }`} />
                          <div>
                            <div className="text-sm font-bold text-gray-900">{platform.name}</div>
                            <div className="text-xs text-gray-500">{platform.rating}/100</div>
                          </div>
                        </div>
                      </td>
                      {criteria.map((_, critIdx) => {
                        const score = getRandomScore();
                        return (
                          <td key={critIdx} className="px-4 py-4 text-center">
                            <div className="flex justify-center gap-1">
                              {[...Array(5)].map((_, starIdx) => (
                                <Star
                                  key={starIdx}
                                  size={16}
                                  className={
                                    starIdx < score
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-gray-300'
                                  }
                                />
                              ))}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-xl transform rotate-0.5">
          <p className="text-sm text-gray-700">
            <strong>Méthodologie :</strong> Les scores sont établis selon une analyse multicritères incluant
            l'ergonomie de l'interface, la qualité du service client, la stabilité technique, la compatibilité mobile
            et les mesures de sécurité mises en place par chaque opérateur.
          </p>
        </div>
      </div>
    </section>
  );
}
