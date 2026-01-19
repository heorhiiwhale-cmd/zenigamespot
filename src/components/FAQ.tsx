import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Comment évaluez-vous les opérateurs présentés ?',
      answer: 'Notre équipe éditoriale analyse chaque plateforme selon une méthodologie rigoureuse incluant l\'ergonomie, la sécurité, la conformité ANJ, la qualité du service client, la stabilité technique et l\'expérience utilisateur globale. Nous accordons une attention particulière à la transparence et aux mesures de jeu responsable.'
    },
    {
      question: 'Les plateformes sont-elles agréées par l\'ANJ ?',
      answer: 'Oui, toutes les plateformes présentées sur ce site disposent d\'un agrément délivré par l\'Autorité Nationale des Jeux (ANJ), l\'organisme régulateur français. Cela garantit leur conformité avec la législation en vigueur et le respect des normes de sécurité et de protection des joueurs.'
    },
    {
      question: 'Le site est-il indépendant ?',
      answer: 'Absolument. Ce site fonctionne de manière totalement indépendante. Nos analyses et comparaisons sont réalisées selon des critères objectifs sans influence extérieure. Notre mission est de fournir une information claire et transparente aux utilisateurs.'
    },
    {
      question: 'Quels types de jeux en ligne sont autorisés en France ?',
      answer: 'En France, les jeux en ligne autorisés et régulés par l\'ANJ comprennent : les paris sportifs, les paris hippiques, le poker en ligne et les loteries en ligne. Ces activités sont strictement encadrées par la réglementation française pour garantir la protection des joueurs.'
    },
    {
      question: 'Dois-je créer un compte sur ce site ?',
      answer: 'Non, aucun compte n\'est nécessaire sur notre site. Nous ne proposons aucun service de jeu ni aucune transaction. Notre plateforme est exclusivement informative et vous permet de découvrir et comparer les opérateurs légaux sans aucune inscription.'
    },
    {
      question: 'Le site propose-t-il des jeux en ligne ?',
      answer: 'Non, ce site ne propose aucun jeu en ligne ni aucune transaction financière. Il s\'agit uniquement d\'une vitrine éditoriale permettant de découvrir et comparer les plateformes agréées par l\'ANJ. Pour jouer, vous devez vous rendre directement sur les sites des opérateurs présentés.'
    },
    {
      question: 'Comment sont choisis les opérateurs présentés ?',
      answer: 'Nous sélectionnons les opérateurs sur la base de leur agrément ANJ, leur réputation, leur ancienneté sur le marché français, la qualité de leur service et leur engagement en matière de jeu responsable. Seules les plateformes conformes aux standards les plus élevés sont retenues.'
    },
    {
      question: 'Les informations sont-elles régulièrement mises à jour ?',
      answer: 'Oui, notre équipe éditoriale révise et actualise régulièrement les informations pour garantir leur exactitude. Les évolutions réglementaires, les nouvelles fonctionnalités des plateformes et les changements significatifs sont pris en compte dans nos analyses.'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 transform rotate-0.5">
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="text-purple-600" size={40} />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Questions Fréquentes
            </h2>
          </div>
          <p className="text-gray-600">
            Tout ce que vous devez savoir sur notre plateforme
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const rotations = ['rotate-0.5', '-rotate-0.5', 'rotate-1', '-rotate-1'];
            const rotation = rotations[index % rotations.length];

            return (
              <div
                key={index}
                className={`transform ${rotation} transition-all duration-300 ${
                  isOpen ? 'scale-102' : ''
                }`}
              >
                <div
                  className={`bg-white rounded-xl shadow-lg border-2 overflow-hidden transition-all ${
                    isOpen ? 'border-purple-300' : 'border-gray-100'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-purple-50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 text-lg">{faq.question}</span>
                    <ChevronDown
                      className={`text-purple-600 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      size={24}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 py-5 bg-gradient-to-br from-purple-50 to-pink-50 border-t-2 border-purple-100">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg border-2 border-purple-200 transform -rotate-0.5">
          <p className="text-center text-gray-700">
            <strong>Une autre question ?</strong> Toutes les informations présentées sur ce site sont
            à caractère informatif et éditorial. Pour toute question spécifique concernant les services
            de jeu, veuillez contacter directement les opérateurs concernés.
          </p>
        </div>
      </div>
    </section>
  );
}
