import React from 'react';
import { useSaveStore } from '../../store/saveStore';
import { Target, Crosshair, Star, BarChart3, Moon } from 'lucide-react';

const StatisticsSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();

  if (!saveData) return null;

  const stats = saveData.save.statistics;

  const updateStat = (key: string, value: any) => {
    updateNestedValue(`save.statistics.${key}`, value);
  };

  return (
    <div className="space-y-8">
      {/* Capturados */}
      <Section title="Pokémon Capturados" icon={<Target className="text-green-600" size={20} />}>
        <StatInput label="Total" value={stats?.totalPokemonCaptured} onChange={(v) => updateStat('totalPokemonCaptured', v)} />
        <StatInput label="Machos" value={stats?.totalMalePokemonCaptured} onChange={(v) => updateStat('totalMalePokemonCaptured', v)} />
        <StatInput label="Hembras" value={stats?.totalFemalePokemonCaptured} onChange={(v) => updateStat('totalFemalePokemonCaptured', v)} />
        <StatInput label="Sin género" value={stats?.totalGenderlessPokemonCaptured} onChange={(v) => updateStat('totalGenderlessPokemonCaptured', v)} />
      </Section>

      {/* Derrotados */}
      <Section title="Pokémon Derrotados" icon={<Crosshair className="text-red-600" size={20} />}>
        <StatInput label="Total" value={stats?.totalPokemonDefeated} onChange={(v) => updateStat('totalPokemonDefeated', v)} />
        <StatInput label="Machos" value={stats?.totalMalePokemonDefeated} onChange={(v) => updateStat('totalMalePokemonDefeated', v)} />
        <StatInput label="Hembras" value={stats?.totalFemalePokemonDefeated} onChange={(v) => updateStat('totalFemalePokemonDefeated', v)} />
        <StatInput label="Sin género" value={stats?.totalGenderlessPokemonDefeated} onChange={(v) => updateStat('totalGenderlessPokemonDefeated', v)} />
      </Section>

      {/* Encontrados */}
      <Section title="Pokémon Encontrados" icon={<BarChart3 className="text-blue-600" size={20} />}>
        <StatInput label="Total" value={stats?.totalPokemonEncountered} onChange={(v) => updateStat('totalPokemonEncountered', v)} />
        <StatInput label="Machos" value={stats?.totalMalePokemonEncountered} onChange={(v) => updateStat('totalMalePokemonEncountered', v)} />
        <StatInput label="Hembras" value={stats?.totalFemalePokemonEncountered} onChange={(v) => updateStat('totalFemalePokemonEncountered', v)} />
        <StatInput label="Sin género" value={stats?.totalGenderlessPokemonEncountered} onChange={(v) => updateStat('totalGenderlessPokemonEncountered', v)} />
      </Section>

      {/* Shinies */}
      <Section title="Shinies" icon={<Star className="text-yellow-500" size={20} />}>
        <StatInput label="Capturados" value={stats?.totalShinyPokemonCaptured} onChange={(v) => updateStat('totalShinyPokemonCaptured', v)} />
        <StatInput label="Derrotados" value={stats?.totalShinyPokemonDefeated} onChange={(v) => updateStat('totalShinyPokemonDefeated', v)} />
        <StatInput label="Encontrados" value={stats?.totalShinyPokemonEncountered} onChange={(v) => updateStat('totalShinyPokemonEncountered', v)} />
        <StatInput label="Eclosionados" value={stats?.totalShinyPokemonHatched} onChange={(v) => updateStat('totalShinyPokemonHatched', v)} />
      </Section>

      {/* Sombra */}
      <Section title="Pokémon Sombra" icon={<Moon className="text-purple-600" size={20} />}>
        <StatInput label="Capturados" value={stats?.totalShadowPokemonCaptured} onChange={(v) => updateStat('totalShadowPokemonCaptured', v)} />
        <StatInput label="Derrotados" value={stats?.totalShadowPokemonDefeated} onChange={(v) => updateStat('totalShadowPokemonDefeated', v)} />
      </Section>

      {/* Generales */}
      <Section title="Generales" icon={<BarChart3 className="text-gray-600" size={20} />}>
        <StatInput label="Tiempo jugado (s)" value={stats?.secondsPlayed} onChange={(v) => updateStat('secondsPlayed', v)} />
        <StatInput label="Ataques Click" value={stats?.clickAttacks} onChange={(v) => updateStat('clickAttacks', v)} />
        <StatInput label="Misiones completadas" value={stats?.questsCompleted} onChange={(v) => updateStat('questsCompleted', v)} />
        <StatInput label="Dinero total ganado" value={stats?.totalMoney} onChange={(v) => updateStat('totalMoney', v)} />
        <StatInput label="Fichas totales" value={stats?.totalDungeonTokens} onChange={(v) => updateStat('totalDungeonTokens', v)} />
        <StatInput label="Puntos misión totales" value={stats?.totalQuestPoints} onChange={(v) => updateStat('totalQuestPoints', v)} />
        <StatInput label="Diamantes totales" value={stats?.totalDiamonds} onChange={(v) => updateStat('totalDiamonds', v)} />
        <StatInput label="Puntos granja totales" value={stats?.totalFarmPoints} onChange={(v) => updateStat('totalFarmPoints', v)} />
        <StatInput label="Puntos batalla totales" value={stats?.totalBattlePoints} onChange={(v) => updateStat('totalBattlePoints', v)} />
        <StatInput label="Puntos concurso totales" value={stats?.totalContestTokens} onChange={(v) => updateStat('totalContestTokens', v)} />
      </Section>

      {/* Bayas */}
      <Section title="Bayas" icon={<BarChart3 className="text-emerald-600" size={20} />}>
        <StatInput label="Cosechadas" value={stats?.totalBerriesHarvested} onChange={(v) => updateStat('totalBerriesHarvested', v)} />
        <StatInput label="Obtenidas" value={stats?.totalBerriesObtained} onChange={(v) => updateStat('totalBerriesObtained', v)} />
        <StatInput label="Replantadas" value={stats?.totalBerriesReplanted} onChange={(v) => updateStat('totalBerriesReplanted', v)} />
        <StatInput label="Mutadas" value={stats?.totalBerriesMutated} onChange={(v) => updateStat('totalBerriesMutated', v)} />
        <StatInput label="Mantillos usados" value={stats?.totalMulchesUsed} onChange={(v) => updateStat('totalMulchesUsed', v)} />
        <StatInput label="Palas usadas" value={stats?.totalShovelsUsed} onChange={(v) => updateStat('totalShovelsUsed', v)} />
        <StatInput label="Cosechas manuales" value={stats?.totalManualHarvests} onChange={(v) => updateStat('totalManualHarvests', v)} />
      </Section>

      {/* Gimnasios */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Gimnasios Derrotados (Kanto)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats?.gymsDefeated?.slice(0, 8).map((gym: number, index: number) => (
            <label key={index} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100">
              <input
                type="checkbox"
                checked={gym === 1}
                onChange={(e) => {
                  const newGyms = [...(stats?.gymsDefeated || [])];
                  newGyms[index] = e.target.checked ? 1 : 0;
                  updateStat('gymsDefeated', newGyms);
                }}
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
              />
              <span className="text-sm font-medium">Gimnasio {index + 1}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

// Componente auxiliar: título de sección
const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div>
    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
      {icon}
      {title}
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {children}
    </div>
  </div>
);

// Componente auxiliar: campo de estadística individual
const StatInput: React.FC<{
  label: string;
  value: number | undefined;
  onChange: (val: number) => void;
}> = ({ label, value = 0, onChange }) => (
  <div className="bg-gray-50 p-3 rounded-lg">
    <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(Math.max(0, parseInt(e.target.value) || 0))}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
      min="0"
    />
  </div>
);

export default StatisticsSection;