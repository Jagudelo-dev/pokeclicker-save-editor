import React from 'react';
import { useSaveStore } from '../../store/saveStore';
import { Coins, DollarSign, Star, Clock } from 'lucide-react';

const TrainerSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();

  if (!saveData) return null;

  const { player, save } = saveData;
  const wallet = save.wallet?.currencies || [0, 0, 0, 0, 0, 0, 0];

  const handleCurrencyChange = (index: number, value: string) => {
    const numValue = parseInt(value) || 0;
    const newCurrencies = [...wallet];
    newCurrencies[index] = numValue;
    updateNestedValue('save.wallet.currencies', newCurrencies);
  };

  const handleProfileChange = (field: string, value: any) => {
    updateNestedValue(`save.profile.${field}`, value);
  };

  return (
    <div className="space-y-6">
      {/* Información del Entrenador */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre del Entrenador
          </label>
          <input
            type="text"
            value={save.profile?.name || 'Trainer'}
            onChange={(e) => handleProfileChange('name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            ID de Entrenador
          </label>
          <input
            type="text"
            value={player.trainerId || ''}
            onChange={(e) => updateNestedValue('player.trainerId', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Monedas y Recursos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="text-yellow-500" size={20} />
            <span className="font-medium text-gray-700">Pokédólares</span>
          </div>
          <input
            type="number"
            value={wallet[0] || 0}
            onChange={(e) => handleCurrencyChange(0, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Coins className="text-blue-500" size={20} />
            <span className="font-medium text-gray-700">Fichas Mazmorra</span>
          </div>
          <input
            type="number"
            value={wallet[1] || 0}
            onChange={(e) => handleCurrencyChange(1, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Star className="text-purple-500" size={20} />
            <span className="font-medium text-gray-700">Puntos Misión</span>
          </div>
          <input
            type="number"
            value={wallet[2] || 0}
            onChange={(e) => handleCurrencyChange(2, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="text-green-500" size={20} />
            <span className="font-medium text-gray-700">Diamantes</span>
          </div>
          <input
            type="number"
            value={wallet[5] || 0}
            onChange={(e) => handleCurrencyChange(5, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Badges (Gimnasios) */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Medallas de Gimnasio (Kanto)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {save.badgeCase?.map((badge: boolean, index: number) => {
            if (index >= 8) return null;
            const badgeNames = ['Boulder', 'Cascade', 'Thunder', 'Rainbow', 'Soul', 'Marsh', 'Volcano', 'Earth'];
            return (
              <label key={index} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100">
                <input
                  type="checkbox"
                  checked={badge}
                  onChange={(e) => {
                    const newBadges = [...(save.badgeCase || [])];
                    newBadges[index] = e.target.checked;
                    updateNestedValue('save.badgeCase', newBadges);
                  }}
                  className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
                />
                <span className="text-sm">{badgeNames[index] || `Medalla ${index + 1}`}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Tiempo de juego */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tiempo jugado (segundos)
        </label>
        <input
          type="number"
          value={save.statistics?.secondsPlayed || 0}
          onChange={(e) => updateNestedValue('save.statistics.secondsPlayed', parseInt(e.target.value) || 0)}
          className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          {Math.floor((save.statistics?.secondsPlayed || 0) / 3600)}h {Math.floor(((save.statistics?.secondsPlayed || 0) % 3600) / 60)}m aprox.
        </p>
      </div>
    </div>
  );
};

export default TrainerSection;