import React, { useState, useMemo } from 'react';
import { useSaveStore } from '../../store/saveStore';
import { Search, Trash2, Plus, Star, Moon } from 'lucide-react';

// Mapeo parcial de IDs a nombres (primeros 151)
const POKEMON_NAMES: Record<number, string> = {
  1: 'Bulbasaur', 2: 'Ivysaur', 3: 'Venusaur', 4: 'Charmander', 5: 'Charmeleon',
  6: 'Charizard', 7: 'Squirtle', 8: 'Wartortle', 9: 'Blastoise', 10: 'Caterpie',
  11: 'Metapod', 12: 'Butterfree', 13: 'Weedle', 14: 'Kakuna', 15: 'Beedrill',
  16: 'Pidgey', 17: 'Pidgeotto', 18: 'Pidgeot', 19: 'Rattata', 20: 'Raticate',
  21: 'Spearow', 22: 'Fearow', 23: 'Ekans', 24: 'Arbok', 25: 'Pikachu',
  26: 'Raichu', 27: 'Sandshrew', 28: 'Sandslash', 29: 'Nidoran♀', 30: 'Nidorina',
  31: 'Nidoqueen', 32: 'Nidoran♂', 33: 'Nidorino', 34: 'Nidoking', 35: 'Clefairy',
  36: 'Clefable', 37: 'Vulpix', 38: 'Ninetales', 39: 'Jigglypuff', 40: 'Wigglytuff',
  41: 'Zubat', 42: 'Golbat', 43: 'Oddish', 44: 'Gloom', 45: 'Vileplume',
  46: 'Paras', 47: 'Parasect', 48: 'Venonat', 49: 'Venomoth', 50: 'Diglett',
  51: 'Dugtrio', 52: 'Meowth', 53: 'Persian', 54: 'Psyduck', 55: 'Golduck',
  56: 'Mankey', 57: 'Primeape', 58: 'Growlithe', 59: 'Arcanine', 60: 'Poliwag',
  61: 'Poliwhirl', 62: 'Poliwrath', 63: 'Abra', 64: 'Kadabra', 65: 'Alakazam',
  66: 'Machop', 67: 'Machoke', 68: 'Machamp', 69: 'Bellsprout', 70: 'Weepinbell',
  71: 'Victreebel', 72: 'Tentacool', 73: 'Tentacruel', 74: 'Geodude', 75: 'Graveler',
  76: 'Golem', 77: 'Ponyta', 78: 'Rapidash', 79: 'Slowpoke', 80: 'Slowbro',
  81: 'Magnemite', 82: 'Magneton', 83: 'Farfetch\'d', 84: 'Doduo', 85: 'Dodrio',
  86: 'Seel', 87: 'Dewgong', 88: 'Grimer', 89: 'Muk', 90: 'Shellder',
  91: 'Cloyster', 92: 'Gastly', 93: 'Haunter', 94: 'Gengar', 95: 'Onix',
  96: 'Drowzee', 97: 'Hypno', 98: 'Krabby', 99: 'Kingler', 100: 'Voltorb',
  101: 'Electrode', 102: 'Exeggcute', 103: 'Exeggutor', 104: 'Cubone', 105: 'Marowak',
  106: 'Hitmonlee', 107: 'Hitmonchan', 108: 'Lickitung', 109: 'Koffing', 110: 'Weezing',
  111: 'Rhyhorn', 112: 'Rhydon', 113: 'Chansey', 114: 'Tangela', 115: 'Kangaskhan',
  116: 'Horsea', 117: 'Seadra', 118: 'Goldeen', 119: 'Seaking', 120: 'Staryu',
  121: 'Starmie', 122: 'Mr. Mime', 123: 'Scyther', 124: 'Jynx', 125: 'Electabuzz',
  126: 'Magmar', 127: 'Pinsir', 128: 'Tauros', 129: 'Magikarp', 130: 'Gyarados',
  131: 'Lapras', 132: 'Ditto', 133: 'Eevee', 134: 'Vaporeon', 135: 'Jolteon',
  136: 'Flareon', 137: 'Porygon', 138: 'Omanyte', 139: 'Omastar', 140: 'Kabuto',
  141: 'Kabutops', 142: 'Aerodactyl', 143: 'Snorlax', 144: 'Articuno', 145: 'Zapdos',
  146: 'Moltres', 147: 'Dratini', 148: 'Dragonair', 149: 'Dragonite', 150: 'Mewtwo',
  151: 'Mew',
};

const PokemonSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [newPokemonId, setNewPokemonId] = useState('');

  if (!saveData) return null;

  const caughtPokemon = saveData.save.party?.caughtPokemon || [];

  // Filtrar Pokémon según búsqueda
  const filteredPokemon = useMemo(() => {
    if (!searchTerm.trim()) return caughtPokemon;
    const term = searchTerm.toLowerCase();
    return caughtPokemon.filter((p: any) => {
      const id = p.id;
      const name = (POKEMON_NAMES[id] || `#${id}`).toLowerCase();
      return name.includes(term) || id.toString().includes(term);
    });
  }, [caughtPokemon, searchTerm]);

  // Actualizar un campo de un Pokémon (estructura corregida)
  const updatePokemon = (globalIndex: number, field: string, value: any) => {
    const newList = [...caughtPokemon];
    const pokemon = { ...newList[globalIndex] };

    if (field === 'attack') {
      // El ataque está en la clave "3"
      pokemon[3] = value;
    } else if (field === 'shiny') {
      // shiny se guarda en la clave "2" -> "0"
      const stats = { ...pokemon[2] };
      stats[0] = value ? 1 : 0;
      pokemon[2] = stats;
    } else if (field === 'shadow') {
      // shadow se guarda en la clave "2" -> "2"
      const stats = { ...pokemon[2] };
      stats[2] = value ? 1 : 0;
      pokemon[2] = stats;
    } else if (field === 'gender') {
      // gender se guarda en la clave "2" -> "1" (0=male, 1=female, 2=genderless)
      const stats = { ...pokemon[2] };
      stats[1] = value;
      pokemon[2] = stats;
    } else {
      // Otros campos directos (como id)
      pokemon[field] = value;
    }

    newList[globalIndex] = pokemon;
    updateNestedValue('save.party.caughtPokemon', newList);
  };

  // Eliminar Pokémon
  const removePokemon = (index: number) => {
    const newList = caughtPokemon.filter((_: any, i: number) => i !== index);
    updateNestedValue('save.party.caughtPokemon', newList);
  };

  // Añadir un Pokémon nuevo
  const addPokemon = () => {
    const id = parseInt(newPokemonId);
    if (isNaN(id) || id <= 0) {
      alert('Ingresa un ID de Pokémon válido (número positivo).');
      return;
    }

    const newPokemon = {
      2: { 0: 0, 1: 0, 2: 0 }, // stats: shiny, gender, shadow
      3: 1000,                  // ataque inicial
      id: id,
    };

    const newList = [...caughtPokemon, newPokemon];
    updateNestedValue('save.party.caughtPokemon', newList);
    setNewPokemonId('');
  };

  return (
    <div className="space-y-4">
      {/* Barra de búsqueda y añadir */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nombre o ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="ID"
            value={newPokemonId}
            onChange={(e) => setNewPokemonId(e.target.value)}
            className="w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            min="1"
          />
          <button
            onClick={addPokemon}
            className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            <Plus size={18} />
            Añadir
          </button>
        </div>
      </div>

      {/* Tabla de Pokémon */}
      {filteredPokemon.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {searchTerm ? 'No se encontraron Pokémon.' : 'No hay Pokémon capturados.'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Pokémon</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Ataque</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Shiny</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Shadow</th>
                <th className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase">Género</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPokemon.map((pokemon: any, index: number) => {
                const id = pokemon.id;
                const name = POKEMON_NAMES[id] || `#${id}`;
                const stats = pokemon[2] || { 0: 0, 1: 0, 2: 0 };
                const attack = pokemon[3] || 0;
                const isShiny = stats[0] === 1;   // clave "0" = shiny
                const gender = stats[1] || 0;      // clave "1" = gender
                const isShadow = stats[2] === 1;    // clave "2" = shadow

                return (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://pokeclicker.com/assets/images/pokemon/${id}.png`}
                          alt={name}
                          className="w-10 h-10 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://pokeclicker.com/assets/images/pokemon/0.png';
                          }}
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{name}</div>
                          <div className="text-xs text-gray-500">#{id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <input
                        type="number"
                        value={attack}
                        onChange={(e) => updatePokemon(index, 'attack', parseInt(e.target.value) || 0)}
                        className="w-24 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => updatePokemon(index, 'shiny', !isShiny)}
                        className={`p-1 rounded-full ${isShiny ? 'text-yellow-500 bg-yellow-100' : 'text-gray-300 hover:text-yellow-500'}`}
                        title={isShiny ? 'Quitar shiny' : 'Hacer shiny'}
                      >
                        <Star size={20} fill={isShiny ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => updatePokemon(index, 'shadow', !isShadow)}
                        className={`p-1 rounded-full ${isShadow ? 'text-purple-500 bg-purple-100' : 'text-gray-300 hover:text-purple-500'}`}
                        title={isShadow ? 'Quitar sombra' : 'Hacer sombra'}
                      >
                        <Moon size={20} fill={isShadow ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <select
                        value={gender}
                        onChange={(e) => updatePokemon(index, 'gender', parseInt(e.target.value))}
                        className="px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                      >
                        <option value={0}>♂ Macho</option>
                        <option value={1}>♀ Hembra</option>
                        <option value={2}>⚲ Sin género</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => removePokemon(index)}
                        className="p-1 text-red-500 hover:text-red-700"
                        title="Eliminar Pokémon"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PokemonSection;