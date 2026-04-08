import React, { useState } from 'react';
import { Clock, ChevronDown, Filter } from 'lucide-react';

interface Match {
  id: number;
  teamHome: string;
  teamAway: string;
  time: string;
  matchId: string;
  odds: {
    home: number;
    draw: number;
    away: number;
    over: number;
    under: number;
  };
}

const MatchTable: React.FC = () => {
  const [selectedOdds, setSelectedOdds] = useState<Record<number, string>>({});

  const matches: Match[] = [
    {
      id: 1,
      teamHome: 'Blackpool',
      teamAway: 'Burton',
      time: '21:45',
      matchId: '123456',
      odds: { home: 2.50, draw: 3.25, away: 2.50, over: 1.83, under: 1.83 }
    },
    {
      id: 2,
      teamHome: 'Chelsea',
      teamAway: 'Manchester United',
      time: '20:00',
      matchId: '123457',
      odds: { home: 2.10, draw: 3.40, away: 3.20, over: 1.90, under: 1.90 }
    },
    {
      id: 3,
      teamHome: 'Real Madrid',
      teamAway: 'Barcelona',
      time: '21:00',
      matchId: '123458',
      odds: { home: 1.85, draw: 3.60, away: 4.00, over: 1.75, under: 2.05 }
    },
    {
      id: 4,
      teamHome: 'PSG',
      teamAway: 'Marseille',
      time: '21:00',
      matchId: '123459',
      odds: { home: 1.65, draw: 3.80, away: 4.50, over: 1.70, under: 2.10 }
    },
    {
      id: 5,
      teamHome: 'Bayern Munich',
      teamAway: 'Borussia Dortmund',
      time: '20:30',
      matchId: '123460',
      odds: { home: 1.75, draw: 3.75, away: 4.25, over: 1.80, under: 2.00 }
    },
  ];

  const handleOddClick = (matchId: number, oddType: string) => {
    setSelectedOdds(prev => ({
      ...prev,
      [matchId]: prev[matchId] === oddType ? '' : oddType
    }));
  };

  return (
    <div className="bg-primary border border-gray-700 rounded-lg overflow-hidden">
      {/* En-tête de section */}
      <div className="bg-secondary-dark border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-white">FOOTBALL</h2>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-300">Type de pari:</span>
              <select className="bg-primary border border-gray-600 rounded px-3 py-1 text-gray-200">
                <option>1X2</option>
                <option>Double Chance</option>
                <option>Over/Under</option>
                <option>BTTS</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white">
              <FilterIcon size={16} />
              <span>Filtres</span>
            </button>
            <div className="text-sm text-gray-400">
              {matches.length} matchs
            </div>
          </div>
        </div>

        {/* Sous-filtres */}
        <div className="flex space-x-6 mt-4">
          <button className="text-accent font-semibold border-b-2 border-accent pb-1">
            FT 1X2
          </button>
          <button className="text-gray-400 hover:text-white transition-colors pb-1">
            Over/Under 2.5
          </button>
          <button className="text-gray-400 hover:text-white transition-colors pb-1">
            Double Chance
          </button>
          <button className="text-gray-400 hover:text-white transition-colors pb-1">
            BTTS
          </button>
        </div>
      </div>

      {/* Tableau des matchs - STYLE EXCEL */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* En-têtes de colonnes */}
          <thead>
            <tr className="bg-secondary-dark">
              <th className="table-header text-left w-1/3">MATCH</th>
              <th className="table-header text-center">1</th>
              <th className="table-header text-center">X</th>
              <th className="table-header text-center">2</th>
              <th className="table-header text-center">OVER</th>
              <th className="table-header text-center">UNDER</th>
              <th className="table-header text-center w-20">
                <ChevronDownIcon size={16} className="inline" />
              </th>
            </tr>
          </thead>

          {/* Corps du tableau */}
          <tbody>
            {matches.map(match => (
              <tr 
                key={match.id} 
                className="border-b border-gray-700 hover:bg-gray-800/30 transition-colors"
              >
                {/* Colonne Match */}
                <td className="table-cell">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-white">{match.teamHome} vs {match.teamAway}</div>
                      <div className="flex items-center space-x-4 text-sm text-gray-400 mt-1">
                        <div className="flex items-center space-x-1">
                          <ClockIcon size={14} />
                          <span>{match.time}</span>
                        </div>
                        <div>ID: {match.matchId}</div>
                      </div>
                    </div>
                  </div>
                </td>

                {/* Cote 1 (Home) */}
                <td className="table-cell text-center">
                  <button
                    onClick={() => handleOddClick(match.id, 'home')}
                    className={`odds-button w-16 mx-auto ${
                      selectedOdds[match.id] === 'home' ? 'odds-button-selected' : ''
                    }`}
                  >
                    <div className="font-bold text-lg">{match.odds.home.toFixed(2)}</div>
                  </button>
                </td>

                {/* Cote X (Draw) */}
                <td className="table-cell text-center">
                  <button
                    onClick={() => handleOddClick(match.id, 'draw')}
                    className={`odds-button w-16 mx-auto ${
                      selectedOdds[match.id] === 'draw' ? 'odds-button-selected' : ''
                    }`}
                  >
                    <div className="font-bold text-lg">{match.odds.draw.toFixed(2)}</div>
                  </button>
                </td>

                {/* Cote 2 (Away) */}
                <td className="table-cell text-center">
                  <button
                    onClick={() => handleOddClick(match.id, 'away')}
                    className={`odds-button w-16 mx-auto ${
                      selectedOdds[match.id] === 'away' ? 'odds-button-selected' : ''
                    }`}
                  >
                    <div className="font-bold text-lg">{match.odds.away.toFixed(2)}</div>
                  </button>
                </td>

                {/* Cote OVER */}
                <td className="table-cell text-center">
                  <button
                    onClick={() => handleOddClick(match.id, 'over')}
                    className={`odds-button w-16 mx-auto ${
                      selectedOdds[match.id] === 'over' ? 'odds-button-selected' : ''
                    }`}
                  >
                    <div className="font-bold text-lg">{match.odds.over.toFixed(2)}</div>
                    <div className="text-xs text-gray-400 mt-1">2.5</div>
                  </button>
                </td>

                {/* Cote UNDER */}
                <td className="table-cell text-center">
                  <button
                    onClick={() => handleOddClick(match.id, 'under')}
                    className={`odds-button w-16 mx-auto ${
                      selectedOdds[match.id] === 'under' ? 'odds-button-selected' : ''
                    }`}
                  >
                    <div className="font-bold text-lg">{match.odds.under.toFixed(2)}</div>
                    <div className="text-xs text-gray-400 mt-1">2.5</div>
                  </button>
                </td>

                {/* Colonne actions */}
                <td className="table-cell text-center">
                  <button className="text-gray-400 hover:text-white transition-colors">
                    <ChevronDownIcon size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bannière promo */}
      <div className="bg-gradient-to-r from-accent/20 to-accent/10 border-t border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-300">Winner Loto</div>
            <div className="text-2xl font-bold text-white">100.000.000 CDF</div>
            <div className="text-sm text-gray-400">Jackpot actuel</div>
          </div>
          <button className="btn-primary">
            Participer
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchTable;