import { useState } from 'react';
import { Menu, X, Home, BookOpen, Users, Shield, FileText, HelpCircle, BarChart3 } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'methodology', label: 'Méthodologie', icon: Shield },
    { id: 'glossary', label: 'Glossaire', icon: BookOpen },
    { id: 'about', label: 'Qui sommes-nous', icon: Users },
    { id: 'analytics', label: 'Аналитика', icon: BarChart3 },
    { id: 'privacy', label: 'Confidentialité', icon: FileText },
    { id: 'legal', label: 'Mentions légales', icon: FileText },
    { id: 'faq', label: 'FAQ', icon: HelpCircle }
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => onNavigate('home')}
            className="text-white font-bold text-xl md:text-2xl hover:text-yellow-300 transition-colors transform hover:scale-105"
          >
            Jeux Légaux France
          </button>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    currentPage === item.id
                      ? 'bg-white text-blue-600 font-bold shadow-md'
                      : 'text-white hover:bg-blue-700'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 hover:bg-blue-700 rounded-lg"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      currentPage === item.id
                        ? 'bg-white text-blue-600 font-bold'
                        : 'text-white hover:bg-blue-700'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
