export type PersonalColorSeason = 'spring' | 'summer' | 'autumn' | 'winter';
export type BodyType = 'straight' | 'wave' | 'natural';

export interface DiagnosisInput {
  undertone: 'yellow' | 'blue' | '';
  brightness: 'bright' | 'dark' | '';
  eyeColor: string;
  hairColor: string;
  faceImpression: 'soft' | 'sharp' | '';
  bodyType: BodyType | '';
  style: string;
  concerns: string;
}

export interface MakeupSuggestions {
  foundation: string;
  eyeshadow: string;
  lipstick: string;
  blush: string;
}

export interface BodyTypeSuggestions {
  silhouettes: string[];
  fabrics: string[];
  ngSilhouettes: string[];
  ngFabrics: string[];
}

export interface DiagnosisResult {
  season: PersonalColorSeason;
  seasonLabel: string;
  bodyType: BodyType;
  bodyTypeLabel: string;
  type: string;
  characteristics: string[];
  makeupSuggestions: MakeupSuggestions;
  fashionColors: string[];
  fashionStyles: string[];
  bodyTypeSuggestions: BodyTypeSuggestions;
  ngItems: string[];
  comment: string;
  shareId?: string;
}

export interface WardrobeItem {
  id: string;
  name: string;
  category: 'tops' | 'bottoms' | 'dress' | 'outer' | 'accessory';
  color: string;
  colorHex?: string;
  isCompatible?: boolean;
  createdAt: string;
}

export interface DiagnosisHistoryEntry {
  id: string;
  diagnosedAt: string;
  result: DiagnosisResult;
}

export interface CoupleResult {
  person1: DiagnosisResult;
  person2: DiagnosisResult;
  compatibility: string;
  sharedColors: string[];
  coordinateAdvice: string[];
}

export type Weather = 'sunny' | 'cloudy' | 'rainy' | 'cold' | 'hot';
export type Occasion = 'casual' | 'work' | 'date' | 'formal' | 'outdoor';

export interface TodayOutfitInput {
  weather: Weather;
  occasion: Occasion;
}

export interface TodayOutfitResult {
  outfit: string;
  colorCombo: string[];
  tip: string;
  keyItem: string;
}

export type AppScreen =
  | 'top'
  | 'diagnose'
  | 'loading'
  | 'result'
  | 'wardrobe'
  | 'today'
  | 'history'
  | 'couple'
  | 'shared'
  | 'presentation';
