import React, { useState } from 'react';
import { X, Plus, Minus, ShoppingCart, Download, Calendar } from 'lucide-react';

const SidebarRight: React.FC = () => {
  const [stake, setStake] = useState<number>(1000);
  const [selections, setSelections] = useState([
    { id: 1, match: 'Blackpool vs Burton', market: '1', odds: 2.50, stake: 500 },
    { id: 2, match: 'Chelsea vs Man Utd', market: 'Over 2.5', odds: 1.90, stake: 500 },
  ]);

  const totalOdds = selections.reduce((acc, sel) => acc * sel.odds, 1);
  const potentialWin = stake * totalOdds;

  const removeSelection = (id: number) => {
    setSelections(prev => prev.filter(sel => sel.id !== id));
  };

  const updateStake = (amount: number) => {
    setStake(Math.max(100, amount));
  };

  return (
    <aside className="w-80 bg-primary border-l border-gray-700 h-[calc(100vh-4rem)] overflow-y-auto sticky top-16">
      <div className="p-4">
        {/* En-tête */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <ShoppingCartIcon size={20} />
            <span>Coupon de paris</span>
          </h2>
          <span className="text-sm text-gray-400">{selections.length} sélection(s)</span>
        </div>

        {/* Sélections */}
        <div className="space-y-3 mb-6">
          {selections.map(selection => (
            <div key={selection.id} className="bg-secondary-dark border border-gray-600 rounded-lg p-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-medium text-white text-sm">{selection.match}</div>
                  <div className="text-xs text-gray-400">{selection.market}</div>
                </div>
                <button
                  onClick={() => removeSelection(selection.id)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <XIcon size={16} />
                </button>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-sm">
                  <span className="text-gray-400">Cote: </span>
                  <span className="text-accent font-bold">{selection.odds.toFixed(2)}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-400">Mise: </span>
                  <span className="text-white font-medium">{selection.stake.toLocaleString()} CDF</span>
                </div>
              </div>
            </div>
          ))}

          {selections.length === 0 && (
            <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-700 rounded-lg">
              <ShoppingCartIcon size={32} className="mx-auto mb-2" />
              <p>Aucune sélection</p>
              <p className="text-sm mt-1">Cliquez sur les cotes pour ajouter des paris</p>
            </div>
          )}
        </div>

        {/* Résumé */}
        <div className="bg-secondary-dark rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-200 mb-3">Résumé</h3>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Nombre de paris</span>
              <span className="text-white">{selections.length}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Cote totale</span>
              <span className="text-accent font-bold">{totalOdds.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Mise totale</span>
              <span className="text-white font-medium">{stake.toLocaleString()} CDF</span>
            </div>
            
            <div className="border-t border-gray-700 pt-2 mt-2">
              <div className="flex justify-between font-bold">
                <span className="text-white">Gain potentiel</span>
                <span className="text-green-400">{potentialWin.toLocaleString()} CDF</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contrôle de mise */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-300">Mise (CDF)</label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateStake(stake - 100)}
                className="w-8 h-8 flex items-center justify-center bg-gray-700 rounded hover:bg-gray-600"
              >
                <MinusIcon size={14} />
              </button>
              <button
                onClick={() => updateStake(stake + 100)}
                className="w-8 h-8 flex items-center justify-center bg-gray-700 rounded hover:bg-gray-600"
              >
                <PlusIcon size={14} />
              </button>
            </div>
          </div>
          
          <div className="flex">
            <input
              type="number"
              value={stake}
              onChange={(e) => updateStake(Number(e.target.value))}
              className="flex-1 bg-gray-800 border border-gray-600 rounded-l-lg px-4 py-3 text-white text-center"
            />
            <div className="bg-gray-700 border border-l-0 border-gray-600 rounded-r-lg px-4 py-3 text-gray-300">
              CDF
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-2 mt-2">
            {[500, 1000, 2000, 5000].map(amount => (
              <button
                key={amount}
                onClick={() => updateStake(amount)}
                className={`py-2 text-sm rounded ${
                  stake === amount 
                    ? 'bg-accent text-primary-dark font-bold' 
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {amount.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Code de réservation */}
        <div className="mb-6">
          <label className="block text-sm text-gray-300 mb-2">Code de réservation</label>
          <div className="flex">
            <input
              type="text"
              placeholder="Entrez un code"
              className="flex-1 bg-gray-800 border border-gray-600 rounded-l-lg px-4 py-2 text-white"
            />
            <button className="bg-gray-700 border border-l-0 border-gray-600 rounded-r-lg px-4 py-2 text-gray-300 hover:bg-gray-600">
              Charger
            </button>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="space-y-3">
          <button className="w-full btn-primary py-3 font-bold text-lg">
            Valider le pari
          </button>
          
          <button className="w-full flex items-center justify-center space-x-2 btn-secondary py-3">
            <DownloadIcon size={16} />
            <span>Mes paris</span>
          </button>
          
          <button className="w-full flex items-center justify-center space-x-2 btn-secondary py-3">
            <CalendarIcon size={16} />
            <span>Historique</span>
          </button>
        </div>

        {/* Informations */}
        <div className="mt-6 p-3 bg-gray-800/50 rounded-lg text-xs text-gray-400">
          <p className="mb-1">• Mise minimum: 100 CDF</p>
          <p className="mb-1">• Mise maximum: 1.000.000 CDF</p>
          <p>• Les paris sont soumis aux conditions générales</p>
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;