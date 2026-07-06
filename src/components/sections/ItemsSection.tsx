import React, { useState } from 'react';
import { useSaveStore } from '../../store/saveStore';
import { Search, Plus, Minus } from 'lucide-react';

// Mapeo de algunos objetos a nombres más legibles (puedes ampliarlo)
const itemDisplayNames: Record<string, string> = {
  xAttack: 'Ataque X',
  xClick: 'Click X',
  Lucky_egg: 'Huevo Suerte',
  Dowsing_machine: 'Zahorí',
  Lucky_incense: 'Incienso Suerte',
  Helix_fossil: 'Fósil Hélix',
  Yellow_shard: 'Fragmento Amarillo',
  Green_shard: 'Fragmento Verde',
  Kings_rock: 'Roca del Rey',
};

const ItemsSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();
  const [searchTerm, setSearchTerm] = useState('');

  if (!saveData) return null;

  const itemList = saveData.player._itemList || {};
  const itemEntries = Object.entries(itemList) as [string, number][];

  // Filtrar por búsqueda
  const filteredItems = itemEntries.filter(([key]) => {
    const displayName = itemDisplayNames[key] || key.replace(/_/g, ' ');
    return displayName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Actualizar la cantidad de un ítem
  const updateItem = (itemKey: string, newValue: number) => {
    const clampedValue = Math.max(0, newValue);
    const newItemList = {
      ...itemList,
      [itemKey]: clampedValue,
    };
    updateNestedValue('player._itemList', newItemList);
  };

  return (
    <div className="space-y-4">
      {/* Barra de búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Buscar objeto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Lista de objetos */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {searchTerm ? 'No se encontraron objetos con ese nombre.' : 'No hay objetos en el inventario.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredItems.map(([key, quantity]) => {
            const displayName = itemDisplayNames[key] || key.replace(/_/g, ' ');
            return (
              <div key={key} className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate" title={displayName}>
                    {displayName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{key}</p>
                </div>
                <div className="flex items-center gap-2 ml-3">
                  <button
                    onClick={() => updateItem(key, quantity - 1)}
                    className="p-1 rounded-md hover:bg-gray-200 text-gray-600"
                    disabled={quantity <= 0}
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => updateItem(key, parseInt(e.target.value) || 0)}
                    className="w-16 text-center px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                  />
                  <button
                    onClick={() => updateItem(key, quantity + 1)}
                    className="p-1 rounded-md hover:bg-gray-200 text-gray-600"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ItemsSection;