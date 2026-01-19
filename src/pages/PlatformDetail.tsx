import { Shield, Star, ExternalLink, CheckCircle, Smartphone, Headphones, Lock, TrendingUp } from 'lucide-react';
import { Platform } from '../types/platform';

interface PlatformDetailProps {
  platform: Platform;
}

export function PlatformDetail({ platform }: PlatformDetailProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="transform -rotate-0.5 mb-8">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-200 transform rotate-0.5">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{platform.name}</h1>
                <p className="text-xl text-gray-600 italic">Analyse détaillée et évaluation complète</p>
                {platform.anjApproved && (
                  <div className="flex items-center gap-2 mt-4 bg-emerald-50 border-2 border-emerald-300 px-4 py-2 rounded-xl inline-flex">
                    <Shield className="text-emerald-600" size={24} />
                    <span className="font-bold text-emerald-700">Opérateur agréé ANJ</span>
                  </div>
                )}
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white px-8 py-6 rounded-2xl shadow-xl transform -rotate-3">
                <div className="flex items-center gap-3">
                  <Star size={32} fill="currentColor" />
                  <div>
                    <p className="text-sm opacity-90">Note globale</p>
                    <p className="text-4xl font-bold">{platform.rating}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200 transform rotate-0.5">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Présentation</h2>
                <p className="text-gray-700 leading-relaxed mb-4">{platform.description}</p>
                <p className="text-gray-700 leading-relaxed">
                  Cette plateforme se distingue par son approche professionnelle et sa conformité stricte
                  avec la réglementation française. L'interface a été conçue pour offrir une expérience
                  utilisateur optimale tout en garantissant la sécurité et la transparence.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-2 border-blue-200 transform -rotate-0.5">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Services proposés</h2>
                <div className="space-y-3">
                  {platform.services.map((service, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
                      <CheckCircle className="text-blue-600" size={20} />
                      <span className="font-semibold text-gray-800">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mb-8 transform rotate-0.5">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Points forts</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {platform.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-lg border border-emerald-200"
                  >
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100 transform -rotate-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-lg">
                    <Smartphone className="text-white" size={24} />
                  </div>
                  <h3 className="font-bold text-lg">Ergonomie & UX</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Interface intuitive et design moderne adapté à tous les supports.
                  Navigation fluide et accès rapide aux fonctionnalités principales.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100 transform rotate-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-3 rounded-lg">
                    <Lock className="text-white" size={24} />
                  </div>
                  <h3 className="font-bold text-lg">Sécurité</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Protocoles de sécurité avancés, chiffrement des données et conformité RGPD.
                  Protection optimale des informations personnelles.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100 transform -rotate-0.5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-lg">
                    <Headphones className="text-white" size={24} />
                  </div>
                  <h3 className="font-bold text-lg">Support</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Service client réactif et professionnel disponible pour répondre aux questions.
                  Assistance multicanale pour un accompagnement optimal.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-6 rounded-r-xl mb-8 transform rotate-0.5">
              <div className="flex items-start gap-3">
                <Shield className="text-red-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Jeu Responsable</h3>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    {platform.name} met en place des dispositifs de protection des joueurs conformes aux exigences de l'ANJ.
                    Des outils de limitation et d'auto-exclusion sont disponibles pour favoriser une pratique responsable.
                  </p>
                  <p className="text-sm text-gray-600">
                    Rappel : Le jeu comporte des risques. Appelez le <strong>09 74 75 13 13</strong> en cas de besoin.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-6 rounded-xl border-2 border-blue-300 transform -rotate-0.5 mb-8">
              <h3 className="font-bold text-xl text-gray-900 mb-4">Questions fréquentes</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-800 mb-1">La plateforme est-elle sécurisée ?</p>
                  <p className="text-sm text-gray-700">
                    Oui, {platform.name} utilise des protocoles de sécurité avancés et est régulé par l'ANJ.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">Quels services sont proposés ?</p>
                  <p className="text-sm text-gray-700">
                    {platform.services.join(', ')} sont disponibles sur cette plateforme.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">L'application mobile est-elle disponible ?</p>
                  <p className="text-sm text-gray-700">
                    La plateforme est optimisée pour une utilisation mobile et desktop avec une expérience fluide.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                <TrendingUp size={24} />
                Visiter {platform.name}
                <ExternalLink size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg transform rotate-0.5">
          <p className="text-sm text-gray-700">
            <strong>Disclaimer :</strong> Cette page est à caractère informatif uniquement. Ce site ne propose
            aucun jeu ni transaction. Pour utiliser les services de {platform.name}, veuillez vous rendre
            directement sur leur plateforme officielle.
          </p>
        </div>
      </div>
    </div>
  );
}
