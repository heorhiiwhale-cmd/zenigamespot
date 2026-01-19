import { Star, Shield, ExternalLink } from 'lucide-react';
import { Platform } from '../types/platform';

interface PlatformCardProps {
  platform: Platform;
  index: number;
}

export function PlatformCard({ platform, index }: PlatformCardProps) {
  const rotations = ['-rotate-1', 'rotate-1', '-rotate-2', 'rotate-0.5', '-rotate-0.5', 'rotate-2'];
  const shadows = ['shadow-lg', 'shadow-xl', 'shadow-2xl', 'shadow-md'];
  const sizes = ['md:col-span-1', 'md:col-span-1', 'md:col-span-2'];

  const rotation = rotations[index % rotations.length];
  const shadow = shadows[index % shadows.length];
  const size = sizes[index % sizes.length];

  return (
    <div className={`${size} ${rotation} ${shadow} hover:scale-105 transition-transform duration-300`}>
      <div className="bg-white rounded-2xl p-6 h-full border-2 border-gray-100 hover:border-blue-200">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{platform.name}</h3>
            {platform.anjApproved && (
              <div className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
                <Shield size={16} className="transform rotate-12" />
                <span>Opérateur agréé ANJ</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-br from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full transform -rotate-3 shadow-md">
            <Star size={18} fill="currentColor" />
            <span className="font-bold text-lg">{platform.rating}</span>
          </div>
        </div>

        <p className="text-gray-700 mb-4 leading-relaxed">{platform.description}</p>

        <div className="mb-4">
          <h4 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Services proposés</h4>
          <div className="flex flex-wrap gap-2">
            {platform.services.map((service, idx) => (
              <span
                key={idx}
                className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-200"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <h4 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wide">Avantages</h4>
          <ul className="space-y-1.5">
            {platform.features.map((feature, idx) => (
              <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:-rotate-1 shadow-md"
        >
          Découvrir la plateforme
          <ExternalLink size={18} />
        </a>
      </div>
    </div>
  );
}
