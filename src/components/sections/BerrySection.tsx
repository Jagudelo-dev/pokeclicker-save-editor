import React, { useState } from 'react';
import { useSaveStore } from '../../store/saveStore';
import clsx from 'clsx';

const BERRY_NAMES: string[] = [
  '', 'oran', 'aspear', 'rawst', 'cheri', 'pecha', 'chesto',
  'leppa', 'lum', 'sitrus', 'figy', 'wiki', 'mago',
  'aguav', 'iapapa', 'razz', 'bluk', 'nanab',
  'wepear', 'pinap', 'pomeg', 'kelpsy', 'qualot',
  'hondew', 'grepa', 'tamato', 'cornn', 'magost',
  'rabuta', 'nomel', 'spelon', 'pamtre', 'watmel',
  'durin', 'belue', 'occa', 'passho', 'wacan',
  'rindo', 'yache', 'chople', 'kebia', 'shuca',
  'coba', 'payapa', 'tanga', 'chart', 'kasib',
  'haban', 'colbur', 'babiri', 'chilan', 'liechi',
  'ganlon', 'salac', 'petaya', 'apicot', 'lansat',
  'starf', 'enigma', 'micle', 'custap', 'jaboca',
  'rowap', 'roseli', 'kee', 'maranga',
];
const MUTATION_DATA: { padre1: string; padre2: string; hija: string }[] = [
  { padre1: 'cheri', padre2: 'pecha', hija: 'lum' },
  { padre1: 'cheri', padre2: 'rawst', hija: 'sitrus' },
  { padre1: 'pecha', padre2: 'rawst', hija: 'figy' },
  { padre1: 'cheri', padre2: 'aspear', hija: 'wiki' },
  { padre1: 'pecha', padre2: 'aspear', hija: 'mago' },
  { padre1: 'rawst', padre2: 'aspear', hija: 'aguav' },
  { padre1: 'cheri', padre2: 'leppa', hija: 'pomeg' },
  { padre1: 'pecha', padre2: 'leppa', hija: 'kelpsy' },
  { padre1: 'rawst', padre2: 'leppa', hija: 'qualot' },
  { padre1: 'aspear', padre2: 'leppa', hija: 'hondew' },
  { padre1: 'cheri', padre2: 'oran', hija: 'grepa' },
  { padre1: 'pecha', padre2: 'oran', hija: 'tamato' },
  { padre1: 'rawst', padre2: 'oran', hija: 'cornn' },
  { padre1: 'aspear', padre2: 'oran', hija: 'magost' },
  { padre1: 'leppa', padre2: 'oran', hija: 'rabuta' },
  { padre1: 'cheri', padre2: 'sitrus', hija: 'nomel' },
  { padre1: 'pecha', padre2: 'sitrus', hija: 'spelon' },
  { padre1: 'rawst', padre2: 'sitrus', hija: 'pamtre' },
  { padre1: 'aspear', padre2: 'sitrus', hija: 'watmel' },
  { padre1: 'leppa', padre2: 'sitrus', hija: 'durin' },
  { padre1: 'oran', padre2: 'sitrus', hija: 'belue' },
];
const MULCH_NAMES = ['Ninguno', 'Boost', 'Rich', 'Surprise', 'Amaze', 'Spooky', 'Very'];

type BerryTab = 'inventory' | 'plots' | 'mutations' | 'tools';

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const BerrySection: React.FC = () => {
  const { saveData, updateNestedValue } = useSaveStore();
  const [tab, setTab] = useState<BerryTab>('inventory');
  const [selectedPlot, setSelectedPlot] = useState<number | null>(null);

  if (!saveData) return null;

  const farming = saveData.save.farming;
  const berryList = farming?.berryList || [];
  const unlockedBerries = farming?.unlockedBerries || [];
  const plotList = farming?.plotList || [];
  const mulchList = farming?.mulchList || [];
  const mutations = farming?.mutations || [];
  const shovelAmt = farming?.shovelAmt || 0;
  const mulchShovelAmt = farming?.mulchShovelAmt || 0;

  const getBerrySprite = (name: string) => {
    const primary = `https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/items/${name}-berry.png`;
    const fallback = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${name}-berry.png`;
    return { primary, fallback };
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const parent = img.parentElement;
    if (!parent) return;

    if (img.dataset.triedFallback === 'true') {
      img.style.display = 'none';
      const placeholder = parent.querySelector('.berry-placeholder') as HTMLElement;
      if (placeholder) placeholder.classList.remove('hidden');
      return;
    }

    const fallbackUrl = img.dataset.fallback;
    if (fallbackUrl) {
      img.src = fallbackUrl;
      img.dataset.triedFallback = 'true';
    } else {
      img.style.display = 'none';
      const placeholder = parent.querySelector('.berry-placeholder') as HTMLElement;
      if (placeholder) placeholder.classList.remove('hidden');
    }
  };

  const setBerryAmount = (index: number, amount: number) => {
    const newList = [...berryList];
    newList[index] = Math.max(0, amount);
    updateNestedValue('save.farming.berryList', newList);
  };

  const toggleBerryUnlock = (index: number, unlocked: boolean) => {
    const newUnlocked = [...unlockedBerries];
    newUnlocked[index] = unlocked;
    updateNestedValue('save.farming.unlockedBerries', newUnlocked);
  };

  const updatePlot = (index: number, field: string, value: any) => {
    const newPlots = [...plotList];
    newPlots[index] = { ...newPlots[index], [field]: value };
    updateNestedValue('save.farming.plotList', newPlots);
  };

  const getAgeColor = (age: number) => {
    switch (age) {
      case 0: return 'bg-amber-200';
      case 1: return 'bg-green-200';
      case 2: return 'bg-green-400';
      case 3: return 'bg-green-600';
      case 4: return 'bg-red-400';
      case 5: return 'bg-gray-400';
      default: return 'bg-gray-200';
    }
  };

  return (
    <div className="space-y-4">
      {/* Pestañas */}
      <div className="flex border-b border-gray-200">
        {(['inventory', 'plots', 'mutations', 'tools'] as BerryTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              'px-4 py-2 text-sm font-medium border-b-2 transition-colors',
              tab === t
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            )}
          >
            {t === 'inventory' && 'Inventario'}
            {t === 'plots' && 'Parcelas'}
            {t === 'mutations' && 'Mutaciones'}
            {t === 'tools' && 'Herramientas'}
          </button>
        ))}
      </div>

      {/* Inventario */}
      {tab === 'inventory' && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Inventario de Bayas</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {BERRY_NAMES.map((name, id) => {
              if (id === 0) return null;
              const amount = berryList[id] || 0;
              const unlocked = unlockedBerries[id] || false;
              const { primary, fallback } = getBerrySprite(name);

              return (
                <div key={id} className="bg-gray-50 rounded-lg p-2 flex flex-col items-center gap-1">
                  <div className="relative w-8 h-8 flex items-center justify-center">
                    <img
                      src={primary}
                      data-fallback={fallback}
                      alt={name}
                      className="w-8 h-8 object-contain"
                      onError={handleImgError}
                    />
                    <span className="berry-placeholder hidden text-lg">🍓</span>
                  </div>
                  <span className="text-xs font-medium text-gray-700 text-center capitalize">
                    {capitalize(name)}
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setBerryAmount(id, parseInt(e.target.value) || 0)}
                    className="w-full px-1 py-0.5 border border-gray-300 rounded text-xs text-center"
                    min="0"
                  />
                  <label className="flex items-center gap-1 text-xs mt-1">
                    <input
                      type="checkbox"
                      checked={unlocked}
                      onChange={(e) => toggleBerryUnlock(id, e.target.checked)}
                      className="rounded border-gray-300 text-blue-600"
                    />
                    Desbloq.
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Parcelas */}
      {tab === 'plots' && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Parcelas de Cultivo</h3>
          <div className="grid grid-cols-5 gap-2 mb-6">
            {plotList.map((plot: any, idx: number) => {
              const age = plot.age || 0;
              const isUnlocked = !!plot.isUnlocked;
              const berryName = plot.berry > 0 ? BERRY_NAMES[plot.berry] : '';
              const { primary, fallback } = berryName ? getBerrySprite(berryName) : { primary: '', fallback: '' };

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedPlot(idx)}
                  disabled={!isUnlocked}
                  className={clsx(
                    'aspect-square rounded-lg flex flex-col items-center justify-center p-1 border-2 transition-all relative',
                    isUnlocked
                      ? 'border-gray-300 hover:border-blue-400 bg-white'
                      : 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                  )}
                  title={`Parcela ${idx + 1}`}
                >
                  <div className={clsx('w-4 h-4 rounded-full mb-1', getAgeColor(age))} />

                  {berryName ? (
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <img
                        src={primary}
                        data-fallback={fallback}
                        alt={berryName}
                        className="w-8 h-8 object-contain"
                        onError={handleImgError}
                      />
                      <span className="berry-placeholder hidden text-lg">🍓</span>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400">Vacío</span>
                  )}
                  <span className="text-xs mt-1 font-mono">{idx + 1}</span>
                  {plot.mulch > 0 && (
                    <span className="absolute top-1 right-1 text-xs" title={MULCH_NAMES[plot.mulch]}>
                      🌿
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedPlot !== null && (
            <PlotEditor
              plot={plotList[selectedPlot]}
              index={selectedPlot}
              updatePlot={updatePlot}
              onClose={() => setSelectedPlot(null)}
              berryNames={BERRY_NAMES}
              mulchNames={MULCH_NAMES}
              getSprite={getBerrySprite}
              onImgError={handleImgError}
            />
          )}
        </div>
      )}

      {/* Mutaciones (actualizada con Descubrir/Olvidar) */}
      {tab === 'mutations' && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Mutaciones de Bayas</h3>
          <p className="text-sm text-gray-600 mb-3">
            Descubre u olvida combinaciones genéticas. Verde = descubierta.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {mutations.map((mutation: any, idx: number) => {
              const data = MUTATION_DATA[idx];
              const isDiscovered =
                mutation &&
                mutation.seen &&
                Array.isArray(mutation.seen) &&
                mutation.seen.length === 4 &&
                mutation.seen.every((v: boolean) => v === true);

              if (data) {
                const { primary: p1, fallback: f1 } = getBerrySprite(data.padre1);
                const { primary: p2, fallback: f2 } = getBerrySprite(data.padre2);
                const { primary: p3, fallback: f3 } = getBerrySprite(data.hija);
                return (
                  <div
                    key={idx}
                    className={clsx(
                      'p-3 rounded-lg flex flex-col items-center gap-2 transition-colors',
                      isDiscovered
                        ? 'bg-green-100 border border-green-300'
                        : 'bg-gray-50 border border-transparent'
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <div className="relative w-8 h-8">
                        <img src={p1} data-fallback={f1} alt={data.padre1} className="w-8 h-8 object-contain" onError={handleImgError} />
                        <span className="berry-placeholder invisible text-lg absolute inset-0 flex items-center justify-center">🍓</span>
                      </div>
                      <span className="text-lg">+</span>
                      <div className="relative w-8 h-8">
                        <img src={p2} data-fallback={f2} alt={data.padre2} className="w-8 h-8 object-contain" onError={handleImgError} />
                        <span className="berry-placeholder invisible text-lg absolute inset-0 flex items-center justify-center">🍓</span>
                      </div>
                      <span className="text-lg">=</span>
                      <div className="relative w-8 h-8">
                        <img src={p3} data-fallback={f3} alt={data.hija} className="w-8 h-8 object-contain" onError={handleImgError} />
                        <span className="berry-placeholder invisible text-lg absolute inset-0 flex items-center justify-center">🍓</span>
                      </div>
                    </div>
                    <span className="text-xs capitalize">
                      {capitalize(data.padre1)} + {capitalize(data.padre2)} → {capitalize(data.hija)}
                    </span>
                    <button
                      onClick={() => {
                        if (isDiscovered) {
                          const newMutations = [...mutations];
                          newMutations[idx] = { ...newMutations[idx], seen: [false, false, false, false] };
                          updateNestedValue('save.farming.mutations', newMutations);
                        } else {
                          const newMutations = [...mutations];
                          if (newMutations[idx]) {
                            newMutations[idx] = { ...newMutations[idx], seen: [true, true, true, true] };
                          } else {
                            newMutations[idx] = { seen: [true, true, true, true], last: null };
                          }
                          updateNestedValue('save.farming.mutations', newMutations);
                        }
                      }}
                      className={clsx(
                        'px-3 py-1 text-white text-xs rounded transition-colors',
                        isDiscovered
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-blue-600 hover:bg-blue-700'
                      )}
                    >
                      {isDiscovered ? 'Olvidar' : 'Descubrir'}
                    </button>
                  </div>
                );
              } else {
                return (
                  <div
                    key={idx}
                    className={clsx(
                      'p-3 rounded-lg flex items-center justify-between transition-colors',
                      isDiscovered
                        ? 'bg-green-100 border border-green-300'
                        : 'bg-gray-50 border border-transparent'
                    )}
                  >
                    <span className="text-sm">Mutación #{idx + 1}</span>
                    <button
                      onClick={() => {
                        const newMutations = [...mutations];
                        if (isDiscovered) {
                          newMutations[idx] = { ...newMutations[idx], seen: [false, false, false, false] };
                        } else {
                          if (newMutations[idx]) {
                            newMutations[idx] = { ...newMutations[idx], seen: [true, true, true, true] };
                          } else {
                            newMutations[idx] = { seen: [true, true, true, true], last: null };
                          }
                        }
                        updateNestedValue('save.farming.mutations', newMutations);
                      }}
                      className={clsx(
                        'px-3 py-1 text-white text-xs rounded transition-colors',
                        isDiscovered
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-blue-600 hover:bg-blue-700'
                      )}
                    >
                      {isDiscovered ? 'Olvidar' : 'Descubrir'}
                    </button>
                  </div>
                );
              }
            })}
            {mutations.length === 0 && (
              <p className="text-sm text-gray-500 col-span-full">No hay datos de mutaciones en este save.</p>
            )}
          </div>
        </div>
      )}

      {/* Herramientas */}
      {tab === 'tools' && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Herramientas y Mantillos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-1">Palas normales</label>
              <input
                type="number"
                value={shovelAmt}
                onChange={(e) => updateNestedValue('save.farming.shovelAmt', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-1">Palas de mantillo</label>
              <input
                type="number"
                value={mulchShovelAmt}
                onChange={(e) => updateNestedValue('save.farming.mulchShovelAmt', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
          <h4 className="text-md font-medium mb-2">Mantillos disponibles</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MULCH_NAMES.map((name, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                <span className="text-sm font-medium">{name}</span>
                <input
                  type="number"
                  value={mulchList[idx] || 0}
                  onChange={(e) => {
                    const newMulch = [...mulchList];
                    newMulch[idx] = Math.max(0, parseInt(e.target.value) || 0);
                    updateNestedValue('save.farming.mulchList', newMulch);
                  }}
                  className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-sm"
                  min="0"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ====================== */
/* Componente PlotEditor  */
/* ====================== */
const PlotEditor: React.FC<{
  plot: any;
  index: number;
  updatePlot: (i: number, f: string, v: any) => void;
  onClose: () => void;
  berryNames: string[];
  mulchNames: string[];
  getSprite: (name: string) => { primary: string; fallback: string };
  onImgError: (e: React.SyntheticEvent<HTMLImageElement>) => void;
}> = ({ plot, index, updatePlot, onClose, berryNames, mulchNames, getSprite, onImgError }) => {
  const age = plot.age || 0;
  const ageLabels = ['Semilla', 'Brote', 'Creciendo', 'Madurando', '¡Lista!', 'Marchita'];
  const berryName = plot.berry > 0 ? berryNames[plot.berry] : '';
  const { primary, fallback } = berryName ? getSprite(berryName) : { primary: '', fallback: '' };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-80 max-w-full">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold">Parcela #{index + 1}</h4>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <div className="space-y-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={!!plot.isUnlocked}
              onChange={(e) => updatePlot(index, 'isUnlocked', e.target.checked)}
              className="rounded border-gray-300 text-blue-600"
            />
            Desbloqueada
          </label>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Baya plantada</label>
            <select
              value={plot.berry ?? -1}
              onChange={(e) => updatePlot(index, 'berry', parseInt(e.target.value))}
              className="w-full px-2 py-1 border border-gray-300 rounded"
            >
              <option value={-1}>Ninguna</option>
              {berryNames.map((name, id) => id > 0 && (
                <option key={id} value={id}>{capitalize(name)}</option>
              ))}
            </select>
            {berryName && (
              <div className="mt-2 relative w-8 h-8 flex items-center justify-center">
                <img
                  src={primary}
                  data-fallback={fallback}
                  alt={berryName}
                  className="w-8 h-8 object-contain"
                  onError={onImgError}
                />
                <span className="berry-placeholder hidden text-lg">🍓</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Edad: {ageLabels[age]} ({age})
            </label>
            <input
              type="range"
              min="0"
              max="5"
              value={age}
              onChange={(e) => updatePlot(index, 'age', parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              {ageLabels.map((_l, i) => <span key={i}>{i}</span>)}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mantillo</label>
            <select
              value={plot.mulch ?? 0}
              onChange={(e) => updatePlot(index, 'mulch', parseInt(e.target.value))}
              className="w-full px-2 py-1 border border-gray-300 rounded"
            >
              {mulchNames.map((name, idx) => (
                <option key={idx} value={idx}>{name}</option>
              ))}
            </select>
            {plot.mulch > 0 && (
              <input
                type="number"
                value={plot.mulchTimeLeft || 0}
                onChange={(e) => updatePlot(index, 'mulchTimeLeft', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full mt-1 px-2 py-1 border border-gray-300 rounded text-sm"
                placeholder="Turnos restantes"
              />
            )}
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={!!plot.isSafeLocked}
              onChange={(e) => updatePlot(index, 'isSafeLocked', e.target.checked)}
              className="rounded border-gray-300 text-blue-600"
            />
            Bloqueo seguro
          </label>
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default BerrySection;