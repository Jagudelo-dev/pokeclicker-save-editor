// Tipos para el guardado de PokeClicker (MVP simplificado pero extensible)

export interface Player {
  _timeTraveller: boolean;
  effectList: Record<string, any>;
  _lastSeen: number;
  _region: number;
  _subregion: number;
  _route: number;
  _townName: string;
  highestRegion: number;
  highestSubRegion: number;
  regionStarters: number[];
  _itemList: Record<string, number>;
  _itemMultipliers: Record<string, any>;
  _origins: string[];
  trainerId: string;
  _createdTime: number;
}

export interface Save {
  update: { version: string };
  profile: Record<string, any>;
  breeding: Record<string, any>;
  pokeballs: Record<string, any>;
  pokeballFilters: Record<string, any>;
  wallet: { currencies: number[] };
  keyItems: Record<string, boolean>;
  badgeCase: boolean[];
  oakItems: Record<string, any>;
  oakItemLoadouts: any[];
  categories: Record<string, any>;
  party: Record<string, any>;
  gems: Record<string, any>;
  underground: Record<string, any>;
  farming: Record<string, any>;
  logbook: Record<string, any>;
  redeemableCodes: any[];
  statistics: Record<string, any>;
  quests: Record<string, any>;
  events: Record<string, any>;
  discord: Record<string, any>;
  achievementTracker: Record<string, any>;
  challenges: Record<string, any>;
  battleFrontier: Record<string, any>;
  saveReminder: Record<string, any>;
  BattleCafe: Record<string, any>;
  dreamOrbs: Record<string, any>;
  purifyChamber: Record<string, any>;
  weatherApp: Record<string, any>;
  zMoves: Record<string, any>;
  achievements: any[];
}

export interface Settings {
  [key: string]: any;
}

export interface SaveData {
  player: Player;
  save: Save;
  settings: Settings;
}