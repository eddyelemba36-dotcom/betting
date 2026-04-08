import React from 'react';
import Header from './components/Header';
import SidebarLeft from './components/SidebarLeft';
import MatchTable from './components/MatchTable';
import SidebarRight from './components/SidebarRight';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-primary-dark">
      {/* Header fixe */}
      <Header />

      {/* Layout principal - 3 colonnes */}
      <div className="container mx-auto px-4">
        <div className="flex">
          {/* Sidebar gauche - Navigation sports */}
          <div className="hidden lg:block">
            <SidebarLeft />
          </div>

          {/* Contenu central - Tableau des matchs */}
          <div className="flex-1 min-w-0 px-0 lg:px-4 py-4">
            <MatchTable />
            
            {/* Section supplémentaire pour mobile */}
            <div className="mt-6 lg:hidden">
              <div className="bg-primary border border-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-bold text-white mb-3">Navigation rapide</h3>
                <div className="grid grid-cols-2 gap-2">
                  <button className="btn-secondary py-2">Football</button>
                  <button className="btn-secondary py-2">Basketball</button>
                  <button className="btn-secondary py-2">Tennis</button>
                  <button className="btn-secondary py-2">Tous les sports</button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar droite - Coupon de paris */}
          <div className="hidden xl:block">
            <SidebarRight />
          </div>
        </div>

        {/* Version mobile du coupon */}
        <div className="xl:hidden mt-6">
          <div className="bg-primary border border-gray-700 rounded-lg">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-lg font-bold text-white">Votre coupon</h3>
            </div>
            <div className="p-4">
              <p className="text-gray-400 text-sm mb-4">
                Sur mobile, le coupon complet est disponible après connexion.
              </p>
              <button className="w-full btn-primary py-3">
                Voir le coupon complet
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;