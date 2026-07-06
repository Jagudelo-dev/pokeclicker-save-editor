import React from 'react';
import { useSaveStore } from '../../store/saveStore';
import { Volume2, Bell, Monitor, Keyboard, Layout } from 'lucide-react';

const SettingsSection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();

  if (!saveData) return null;

  const settings = saveData.settings;

  const updateSetting = (key: string, value: any) => {
    updateNestedValue(`settings.${key}`, value);
  };

  return (
    <div className="space-y-8">
      {/* Tema y Visual */}
      <Section title="Tema y Visual" icon={<Monitor className="text-blue-600" size={20} />}>
        <SelectSetting
          label="Tema"
          value={settings?.theme || 'yeti'}
          options={['yeti', 'dark', 'light', 'ocean', 'forest']}
          onChange={(val) => updateSetting('theme', val)}
        />
        <SelectSetting
          label="Imagen de fondo"
          value={settings?.backgroundImage || 'background-day'}
          options={['background-day', 'background-night', 'background-sunset']}
          onChange={(val) => updateSetting('backgroundImage', val)}
        />
        <ToggleSetting
          label="Mostrar animación de monedas ganadas"
          value={settings?.['showCurrencyGainedAnimation']}
          onChange={(val) => updateSetting('showCurrencyGainedAnimation', val)}
        />
        <ToggleSetting
          label="Mostrar animación de monedas perdidas"
          value={settings?.['showCurrencyLostAnimation']}
          onChange={(val) => updateSetting('showCurrencyLostAnimation', val)}
        />
        <SelectSetting
          label="Estilo de botones de la tienda"
          value={settings?.shopButtons || 'original'}
          options={['original', 'compact', 'detailed']}
          onChange={(val) => updateSetting('shopButtons', val)}
        />
      </Section>

      {/* Sonido */}
      <Section title="Sonido" icon={<Volume2 className="text-green-600" size={20} />}>
        <ToggleSetting
          label="Silenciar todo"
          value={settings?.['sound.muted']}
          onChange={(val) => updateSetting('sound.muted', val)}
        />
        <SliderSetting
          label="Volumen"
          value={settings?.['sound.volume'] || 100}
          min={0}
          max={100}
          onChange={(val) => updateSetting('sound.volume', val)}
        />
        <ToggleSetting
          label="Sonido al encontrar Shiny"
          value={settings?.['sound.Shinny Pokémon encountered/hatched/wandering']}
          onChange={(val) => updateSetting('sound.Shinny Pokémon encountered/hatched/wandering', val)}
        />
        <ToggleSetting
          label="Sonido al capturar Shiny"
          value={settings?.['sound.New Pokémon/shiny captured']}
          onChange={(val) => updateSetting('sound.New Pokémon/shiny captured', val)}
        />
        <ToggleSetting
          label="Sonido de huevo listo"
          value={settings?.['sound.Egg ready to hatch']}
          onChange={(val) => updateSetting('sound.Egg ready to hatch', val)}
        />
        <ToggleSetting
          label="Sonido de misión lista"
          value={settings?.['sound.Quest is ready to be completed']}
          onChange={(val) => updateSetting('sound.Quest is ready to be completed', val)}
        />
      </Section>

      {/* Notificaciones */}
      <Section title="Notificaciones" icon={<Bell className="text-yellow-600" size={20} />}>
        <ToggleSetting
          label="Notificaciones de escritorio"
          value={settings?.['notification.encountered_shiny.desktop']}
          onChange={(val) => updateSetting('notification.encountered_shiny.desktop', val)}
        />
        <ToggleSetting
          label="Notificación Shiny encontrado"
          value={settings?.['notification.encountered_shiny']}
          onChange={(val) => updateSetting('notification.encountered_shiny', val)}
        />
        <ToggleSetting
          label="Notificación misión lista"
          value={settings?.['notification.quest_ready_to_complete']}
          onChange={(val) => updateSetting('notification.quest_ready_to_complete', val)}
        />
        <ToggleSetting
          label="Notificación de Gimnasio vencido"
          value={settings?.['notification.gym_won']}
          onChange={(val) => updateSetting('notification.gym_won', val)}
        />
        <ToggleSetting
          label="Notificación de huevo listo"
          value={settings?.['notification.ready_to_hatch']}
          onChange={(val) => updateSetting('notification.ready_to_hatch', val)}
        />
      </Section>

      {/* Hotkeys */}
      <Section title="Atajos de Teclado" icon={<Keyboard className="text-purple-600" size={20} />}>
        <TextSetting
          label="Granja"
          value={settings?.hotkeys?.farm || 'F'}
          onChange={(val) => updateSetting('hotkeys.farm', val.toUpperCase())}
        />
        <TextSetting
          label="Criadero"
          value={settings?.hotkeys?.hatchery || 'H'}
          onChange={(val) => updateSetting('hotkeys.hatchery', val.toUpperCase())}
        />
        <TextSetting
          label="Objetos Oak"
          value={settings?.hotkeys?.oakItems || 'O'}
          onChange={(val) => updateSetting('hotkeys.oakItems', val.toUpperCase())}
        />
        <TextSetting
          label="Minas"
          value={settings?.hotkeys?.underground || 'U'}
          onChange={(val) => updateSetting('hotkeys.underground', val.toUpperCase())}
        />
        <TextSetting
          label="Tienda"
          value={settings?.hotkeys?.shop || 'E'}
          onChange={(val) => updateSetting('hotkeys.shop', val.toUpperCase())}
        />
      </Section>

      {/* Distribución de módulos */}
      <Section title="Distribución de Módulos" icon={<Layout className="text-indigo-600" size={20} />}>
        <TextSetting
          label="Columna izquierda"
          value={settings?.['modules.left-column'] || ''}
          onChange={(val) => updateSetting('modules.left-column', val)}
          placeholder="pokeballSelector|battleItemContainer|pokemonListContainer"
        />
        <TextSetting
          label="Columna derecha"
          value={settings?.['modules.right-column'] || ''}
          onChange={(val) => updateSetting('modules.right-column', val)}
          placeholder="oakItemsContainer|breedingDisplay|..."
        />
      </Section>
    </div>
  );
};

// Componentes auxiliares

const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div>
    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
      {icon}
      {title}
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {children}
    </div>
  </div>
);

const ToggleSetting: React.FC<{ label: string; value: boolean | undefined; onChange: (val: boolean) => void }> = ({ label, value = false, onChange }) => (
  <label className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100">
    <input
      type="checkbox"
      checked={value}
      onChange={(e) => onChange(e.target.checked)}
      className="rounded border-gray-300 text-blue-600 shadow-sm focus:ring-blue-500"
    />
    <span className="text-sm text-gray-700">{label}</span>
  </label>
);

const SelectSetting: React.FC<{ label: string; value: string; options: string[]; onChange: (val: string) => void }> = ({ label, value, options, onChange }) => (
  <div className="bg-gray-50 p-3 rounded-lg">
    <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
    >
      {options.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const TextSetting: React.FC<{ label: string; value: string; onChange: (val: string) => void; placeholder?: string }> = ({ label, value, onChange, placeholder }) => (
  <div className="bg-gray-50 p-3 rounded-lg">
    <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
    />
  </div>
);

const SliderSetting: React.FC<{ label: string; value: number; min: number; max: number; onChange: (val: number) => void }> = ({ label, value, min, max, onChange }) => (
  <div className="bg-gray-50 p-3 rounded-lg">
    <label className="block text-xs font-medium text-gray-600 mb-1">{label} ({value})</label>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="w-full"
    />
  </div>
);

export default SettingsSection;