import React from 'react';
import { useSaveStore } from '../../store/saveStore';

// Lista de todos los objetos clave posibles en PokeClicker (puedes ampliarla)
const ALL_KEY_ITEMS = [
  'Teachy_tv',
  'Coin_case',
  'Pokeball_bag',
  'Town_map',
  'Dungeon_ticket',
  'Super_rod',
  'Holo_caster',
  'Mystery_egg',
  'Safari_ticket',
  'Wailmer_pail',
  'Explorer_kit',
  'Eon_ticket',
  'Event_calendar',
  'Gem_case',
  'DNA_splicers',
  'Reins_of_unity',
  'Pokerus_virus',
];

// Nombres legibles
const ITEM_DISPLAY_NAMES: Record<string, string> = {
  Teachy_tv: 'Teachy TV',
  Coin_case: 'Estuche de Monedas',
  Pokeball_bag: 'Mochila Poké Ball',
  Town_map: 'Mapa de la Ciudad',
  Dungeon_ticket: 'Boleto de Mazmorra',
  Super_rod: 'Super Caña',
  Holo_caster: 'Holo Caster',
  Mystery_egg: 'Huevo Misterioso',
  Safari_ticket: 'Boleto Safari',
  Wailmer_pail: 'Regadera Wailmer',
  Explorer_kit: 'Kit de Exploración',
  Eon_ticket: 'Boleto Eón',
  Event_calendar: 'Calendario de Eventos',
  Gem_case: 'Estuche de Gemas',
  DNA_splicers: 'Empalmadores de ADN',
  Reins_of_unity: 'Riendas de Unidad',
  Pokerus_virus: 'Virus Pokérus',
};

const KeyItemsSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();

  if (!saveData) return null;

  const keyItems = saveData.save.keyItems || {};

  const toggleKeyItem = (itemKey: string, checked: boolean) => {
    const updated = { ...keyItems, [itemKey]: checked };
    updateNestedValue('save.keyItems', updated);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ALL_KEY_ITEMS.map((item) => (
          <label
            key={item}
            className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100"
          >
            <input
              type="checkbox"
              checked={!!keyItems[item]}
              onChange={(e) => toggleKeyItem(item, e.target.checked)}
              className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">
              {ITEM_DISPLAY_NAMES[item] || item.replace(/_/g, ' ')}
            </span>
          </label>
        ))}
      </div>
      <p className="text-xs text-gray-500">
        Activa o desactiva los objetos clave. Los cambios se reflejarán en el juego tras importar el save.
      </p>
    </div>
  );
};

export default KeyItemsSection;