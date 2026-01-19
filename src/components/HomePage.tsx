import { PlatformCard } from './PlatformCard';
import { EditorialIntro } from './EditorialIntro';
import { Certifications } from './Certifications';
import { ComparisonTable } from './ComparisonTable';
import { ResponsibleGaming } from './ResponsibleGaming';
import { FAQ } from './FAQ';
import { platforms, shufflePlatforms } from '../data/platforms';
import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface HomePageProps {
  onNavigateToPlatform: (platformId: string) => void;
}

export function HomePage({ onNavigateToPlatform }: HomePageProps) {
  const [displayedPlatforms, setDisplayedPlatforms] = useState(platforms);

  useEffect(() => {
    setDisplayedPlatforms(shufflePlatforms(platforms));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 transform -rotate-0.5">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="text-blue-600 animate-pulse" size={40} />
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                Plateformes Agréées ANJ
              </h1>
              <Sparkles className="text-cyan-600 animate-pulse" size={40} />
            </div>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Découvrez notre sélection d'opérateurs de jeux en ligne légaux et sécurisés en France
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {displayedPlatforms.map((platform, index) => (
              <div
                key={platform.id}
                onClick={() => onNavigateToPlatform(platform.id)}
                className="cursor-pointer"
              >
                <PlatformCard platform={platform} index={index} />
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-100 via-cyan-100 to-blue-100 border-2 border-blue-300 rounded-2xl p-6 transform rotate-0.5 shadow-xl">
            <p className="text-center text-gray-800 font-medium leading-relaxed">
              <strong>Note importante :</strong> Les notes attribuées (entre 90 et 100) reflètent notre
              évaluation éditoriale selon une méthodologie rigoureuse. L'ordre de présentation est aléatoire
              et ne constitue pas un classement hiérarchique. Tous les opérateurs présentés sont agréés ANJ.
            </p>
          </div>
        </div>
      </section>

      <EditorialIntro />
      <Certifications />
      <ComparisonTable />

      <section className="py-16 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 transform -rotate-0.5">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi Ces Plateformes ?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Agrément ANJ Vérifié',
                desc: 'Chaque opérateur présenté dispose d\'une licence officielle délivrée par l\'Autorité Nationale des Jeux.'
              },
              {
                title: 'Sécurité Maximale',
                desc: 'Protocoles de chiffrement avancés et conformité RGPD pour protéger vos données personnelles.'
              },
              {
                title: 'Jeu Responsable',
                desc: 'Outils de limitation et d\'auto-exclusion disponibles pour une pratique contrôlée et sécurisée.'
              },
              {
                title: 'Ergonomie Évaluée',
                desc: 'Interfaces testées et analysées pour garantir une expérience utilisateur optimale et intuitive.'
              },
              {
                title: 'Support Client',
                desc: 'Services d\'assistance réactifs et professionnels pour répondre à toutes vos questions.'
              },
              {
                title: 'Transparence Totale',
                desc: 'Conditions claires, informations accessibles et communication transparente des risques.'
              }
            ].map((item, idx) => {
              const rotations = ['rotate-1', '-rotate-1', 'rotate-0.5', '-rotate-0.5', 'rotate-2', '-rotate-2'];
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100 transform ${rotations[idx]} hover:scale-105 transition-transform`}
                >
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ResponsibleGaming />
      <FAQ />
    </div>
  );
}
