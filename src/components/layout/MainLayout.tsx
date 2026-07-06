import React, { useState } from 'react';
import { useSaveStore } from '../../store/saveStore';
import TrainerSection from '../sections/TrainerSection';
import ItemsSection from '../sections/ItemsSection';
import { downloadSave } from '../../utils/exportUtils';
import BreedingSection from '../sections/BreedingSection';
import StatisticsSection from '../sections/StatisticsSection';
import KeyItemsSection from '../sections/KeyItemsSection';
import SettingsSection from '../sections/SettingsSection';
import PokemonSection from '../sections/PokemonSection';
import BerrySection from '../sections/BerrySection';
import Footer from '../ui/Footer';
import {
  User,
  Package,
  Key,
  Egg,
  BarChart3,
  Settings,
  Download,
  Home,
  Star,
  Sprout,
} from 'lucide-react';
import clsx from 'clsx';

type Section =
  'home'
  | 'trainer'
  | 'items'
  | 'keyItems'
  | 'breeding'
  | 'statistics'
  | 'pokemon'
  | 'berries'
  | 'settings';

const navItems = [
  { id: 'home' as Section, label: 'Inicio', icon: <Home size={20} /> },
  { id: 'trainer' as Section, label: 'Entrenador', icon: <User size={20} /> },
  { id: 'items' as Section, label: 'Objetos', icon: <Package size={20} /> },
  { id: 'keyItems' as Section, label: 'Obj. Clave', icon: <Key size={20} /> },
  { id: 'breeding' as Section, label: 'Crianza', icon: <Egg size={20} /> },
  { id: 'statistics' as Section, label: 'Estadísticas', icon: <BarChart3 size={20} /> },
  { id: 'pokemon' as Section, label: 'Pokémon', icon: <Star size={20} /> },
  { id: 'berries' as Section, label: 'Bayas', icon: <Sprout size={20} /> },
  { id: 'settings' as Section, label: 'Opciones del Juego', icon: <Settings size={20} /> },
];

const MainLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('trainer');
  const { saveData, clearSave } = useSaveStore();

  const handleDownload = () => {
    if (saveData) {
      downloadSave(saveData);
    }
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'pokemon':
        return <PokemonSection />;
      case 'settings':
        return <SettingsSection />;
      case 'keyItems':
        return <KeyItemsSection />;
      case 'statistics':
        return <StatisticsSection />;
      case 'breeding':
        return <BreedingSection />;
      case 'trainer':
        return <TrainerSection />;
      case 'berries':
        return <BerrySection />;
      case 'items':
        return <ItemsSection />;
      case 'home':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Bienvenido al Editor</h2>
            <p className="text-gray-600">
              Selecciona una sección en el menú lateral para comenzar a editar tu
              partida de PokeClicker.
            </p>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">
              {navItems.find((item) => item.id === activeSection)?.label}
            </h2>
            <p className="text-gray-500">Próximamente...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">
            PokeClicker Save Editor
          </h2>
          <p className="text-xs text-gray-500 mt-1">v1.0.0 - Fase 3</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={clsx(
                'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                activeSection === item.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t space-y-2">
          <button
            onClick={handleDownload}
            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download size={18} />
            Descargar Save
          </button>
          <button
            onClick={clearSave}
            className="w-full flex items-center justify-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cerrar Archivo
          </button>
        </div>
      </aside>

      {/* Contenido principal + Footer */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">{renderActiveSection()}</div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;