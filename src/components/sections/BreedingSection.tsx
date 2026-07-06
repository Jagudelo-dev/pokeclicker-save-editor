import React from 'react';
import { useSaveStore } from '../../store/saveStore';
import { Egg, Clock, Sparkles } from 'lucide-react';

const BreedingSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();

  if (!saveData) return null;

  const breeding = saveData.save.breeding;

  // Actualizar un huevo específico
  const updateEgg = (index: number, field: string, value: any) => {
    const newEggList = [...breeding.eggList];
    newEggList[index] = { ...newEggList[index], [field]: value };
    updateNestedValue('save.breeding.eggList', newEggList);
  };

  // Actualizar configuración general
  const updateBreeding = (field: string, value: any) => {
    updateNestedValue(`save.breeding.${field}`, value);
  };

  return (
    <div className="space-y-6">
      {/* Configuración general */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Egg className="text-pink-500" size={20} />
            <span className="font-medium text-gray-700">Slots de Huevos</span>
          </div>
          <input
            type="number"
            value={breeding.eggSlots || 0}
            onChange={(e) => updateBreeding('eggSlots', Math.max(0, parseInt(e.target.value) || 0))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            min="0"
          />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="text-blue-500" size={20} />
            <span className="font-medium text-gray-700">Slots de Cola</span>
          </div>
          <input
            type="number"
            value={breeding.queueSlots || 0}
            onChange={(e) => updateBreeding('queueSlots', Math.max(0, parseInt(e.target.value) || 0))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            min="0"
          />
        </div>
      </div>

      {/* Huevos actuales */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Huevos Actuales</h3>
        {breeding.eggList?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {breeding.eggList.map((egg: any, index: number) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg space-y-3">
                <h4 className="font-medium text-gray-800">Huevo #{index + 1}</h4>
                
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Pokémon (ID)
                  </label>
                  <input
                    type="number"
                    value={egg.pokemon || 0}
                    onChange={(e) => updateEgg(index, 'pokemon', Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Pasos actuales
                    </label>
                    <input
                      type="number"
                      value={egg.steps || 0}
                      onChange={(e) => updateEgg(index, 'steps', Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Pasos totales
                    </label>
                    <input
                      type="number"
                      value={egg.totalSteps || 0}
                      onChange={(e) => updateEgg(index, 'totalSteps', Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      min="0"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    <Sparkles className="inline w-3 h-3 mr-1" />
                    Probabilidad Shiny (1 de X)
                  </label>
                  <input
                    type="number"
                    value={egg.shinyChance || 0}
                    onChange={(e) => updateEgg(index, 'shinyChance', Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    min="1"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Tipo de huevo
                  </label>
                  <select
                    value={egg.type || -1}
                    onChange={(e) => updateEgg(index, 'type', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value={-1}>Ninguno</option>
                    <option value={0}>Fuego</option>
                    <option value={1}>Agua</option>
                    <option value={2}>Planta</option>
                    <option value={3}>Eléctrico</option>
                    <option value={4}>Normal</option>
                    <option value={5}>Lucha</option>
                    <option value={6}>Volador</option>
                    <option value={7}>Veneno</option>
                    <option value={8}>Tierra</option>
                    <option value={9}>Roca</option>
                    <option value={10}>Bicho</option>
                    <option value={11}>Fantasma</option>
                    <option value={12}>Acero</option>
                    <option value={13}>Psíquico</option>
                    <option value={14}>Hielo</option>
                    <option value={15}>Dragón</option>
                    <option value={16}>Siniestro</option>
                    <option value={17}>Hada</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No hay huevos en este momento.
          </div>
        )}
      </div>

      {/* Ayudantes */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Ayudantes de Criadero</h3>
        {breeding.hatcheryHelpers?.length > 0 ? (
          <div className="space-y-2">
            {breeding.hatcheryHelpers.map((helper: any, index: number) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600">
                  Ayudante: <span className="font-medium">{helper.id || 'Desconocido'}</span>
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No hay ayudantes contratados.
          </div>
        )}
      </div>
    </div>
  );
};

export default BreedingSection;