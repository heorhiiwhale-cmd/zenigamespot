import { AlertTriangle } from 'lucide-react';

export function ANJBanner() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-b-2 border-amber-400 transform -rotate-0.5 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 transform rotate-0.5">
        <div className="flex items-center justify-center gap-3 flex-wrap text-center">
          <div className="bg-amber-500 text-white rounded-full p-1.5 transform -rotate-12 animate-pulse">
            <AlertTriangle size={18} />
          </div>
          <p className="text-sm md:text-base text-gray-800 font-medium">
            <span className="font-bold text-amber-700">18+</span> • Jouez avec modération •
            Le jeu comporte des risques : endettement, isolement, dépendance.
          </p>
          <div className="hidden sm:block w-px h-6 bg-amber-300" />
          <p className="text-sm text-gray-700">
            Pour obtenir de l'aide, appelez le{' '}
            <span className="font-bold text-amber-700">09 74 75 13 13</span> (appel non surtaxé)
            ou consultez <span className="font-semibold">SOS Joueurs</span>
          </p>
        </div>
      </div>
    </div>
  );
}
