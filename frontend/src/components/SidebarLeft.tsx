import React, { useState } from 'react';
import { 
  Search as SearchIcon, 
  ChevronDown as ChevronDownIcon, 
  ChevronRight as ChevronRightIcon, 
  Football as FootballIcon, 
  Circle as BasketballIcon, 
  Target as TennisIcon, 
  CircleDot as VolleyballIcon 
} from 'lucide-react';

const SidebarLeft: React.FC = () => {
  const [expandedSports, setExpandedSports] = useState<Record<string, boolean>>({
    football: true,
    basketball: false,
    tennis: false,
  });

  const toggleSport = (sport: string) => {
    setExpandedSports(prev => ({
      ...prev,
      [sport]: !prev[sport]
    }));
  };

  const sportsData = {
    football: {
      icon: <FootballIcon size={18} />,
      name: 'Football',
      leagues: [
        { id: 1, name: 'Clubs internationaux', matchCount: 42 },
        { id: 2, name: 'Champions League', matchCount: 8 },
        { id: 3, name: 'Europa League', matchCount: 12 },
        { id: 4, name: 'Conference League', matchCount: 6 },
        { id: 5, name: 'Premier League', matchCount: 28 },
        { id: 6, name: 'La Liga', matchCount: 24 },
        { id: 7, name: 'Serie A', matchCount: 20 },
        { id: 8, name: 'Ligue 1', matchCount: 18 },
        { id: 9, name: 'Bundesliga', matchCount: 22 },
      ]
    },
    basketball: {
      icon: <BasketballIcon size={18} />,
      name: 'Basketball',
      leagues: [
        { id: 10, name: 'NBA', matchCount: 15 },
        { id: 11, name: 'EuroLeague', matchCount: 8 },
      ]
    },
    tennis: {
      icon: <TennisIcon size={18} />,
      name: 'Tennis',
      leagues: [
        { id: 12, name: 'ATP Tour', matchCount: 6 },
        { id: 13, name: 'WTA Tour', matchCount: 4 },
      ]
    },
    volleyball: {
      icon: <VolleyballIcon size={18} />,
      name: 'Volleyball',
      leagues: [
        { id: 14, name: 'Championnat National', matchCount: 3 },
      ]
    }
  };

  return (
    <aside className="w-64 bg-primary border-r border-gray-700 h-[calc(100vh-4rem)] overflow-y-auto sticky top-16">
      <div className="p-4">
        {/* Barre de recherche */}
        <div className="mb-6">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Rechercher un sport ou une ligue..."
              className="w-full pl-10 pr-4 py-2 bg-secondary-dark border border-gray-600 rounded-lg text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* Liste des sports */}
        <div className="space-y-2">
          {Object.entries(sportsData).map(([key, sport]) => (
            <div key={key} className="border border-gray-700 rounded-lg overflow-hidden">
              {/* En-tête du sport */}
              <button
                onClick={() => toggleSport(key)}
                className="w-full flex items-center justify-between p-3 bg-secondary-dark hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="text-gray-300">
                    {sport.icon}
                  </div>
                  <span className="font-medium text-gray-200">{sport.name}</span>
                </div>
                {expandedSports[key] ? (
                  <ChevronDownIcon size={18} className="text-gray-400" />
                ) : (
                  <ChevronRightIcon size={18} className="text-gray-400" />
                )}
              </button>

              {/* Liste des ligues (si expandé) */}
              {expandedSports[key] && (
                <div className="bg-primary-dark border-t border-gray-700">
                  {sport.leagues.map(league => (
                    <div key={league.id} className="flex items-center justify-between p-3 hover:bg-gray-800 transition-colors border-b border-gray-700 last:border-b-0">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          id={`league-${league.id}`}
                          className="w-4 h-4 text-accent bg-gray-700 border-gray-600 rounded focus:ring-accent focus:ring-1"
                          defaultChecked={key === 'football' && league.id <= 4}
                        />
                        <label htmlFor={`league-${league.id}`} className="text-sm text-gray-300 cursor-pointer">
                          {league.name}
                        </label>
                      </div>
                      <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                        {league.matchCount}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Statistiques */}
        <div className="mt-6 p-4 bg-secondary-dark rounded-lg">
          <h3 className="font-semibold text-gray-200 mb-2">Statistiques</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Matchs actifs</span>
              <span className="text-white font-medium">245</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">En direct</span>
              <span className="text-white font-medium">18</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Top matchs</span>
              <span className="text-white font-medium">42</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Marchés</span>
              <span className="text-white font-medium">1,240</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarLeft;