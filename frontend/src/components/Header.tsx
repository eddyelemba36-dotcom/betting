import React from 'react';
import { Menu, Globe, Bell, User, LogIn } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-primary border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo et navigation gauche */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary-dark font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold text-white">DYBET</span>
            </div>

            {/* Navigation principale */}
            <nav className="hidden md:flex items-center space-x-6">
              <button className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
                <MenuIcon size={18} />
                <span>Menu</span>
              </button>
              
              <a href="#" className="text-white font-semibold border-b-2 border-accent pb-1">
                Paris Sportifs
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                En Direct
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Monde Virtuel
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Aviator
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Loto 5/90
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Winner Leagues
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Winner Loto
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Challenge
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Jackpot
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Promos
              </a>
              
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                Shop Virtuel
              </a>
            </nav>
          </div>

          {/* Droite : Langue, notifications, auth */}
          <div className="flex items-center space-x-4">
            {/* Sélecteur de langue */}
            <div className="flex items-center space-x-2 text-gray-300">
              <GlobeIcon size={18} />
              <span className="hidden sm:inline">Français</span>
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
              <BellIcon size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Boutons auth */}
            <div className="flex items-center space-x-3">
              <button className="btn-secondary flex items-center space-x-2">
                <LogInIcon size={16} />
                <span>Connexion</span>
              </button>
              
              <button className="btn-primary flex items-center space-x-2">
                <UserIcon size={16} />
                <span>S'inscrire</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;