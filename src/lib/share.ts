import { supabase } from './supabase';
import type { DiagnosisResult, WardrobeItem, DiagnosisHistoryEntry, CoupleResult } from '../types/diagnosis';

export async function saveDiagnosisForShare(result: DiagnosisResult): Promise<string | null> {
  const { data, error } = await supabase
    .from('diagnoses')
    .insert({
      season: result.season,
      season_label: result.seasonLabel,
      body_type: result.bodyType,
      body_type_label: result.bodyTypeLabel,
      type: result.type,
      result_json: result,
    })
    .select('id')
    .maybeSingle();

  if (error || !data) return null;
  return data.id as string;
}

export async function loadSharedDiagnosis(shareId: string): Promise<DiagnosisResult | null> {
  const { data, error } = await supabase
    .from('diagnoses')
    .select('result_json')
    .eq('id', shareId)
    .maybeSingle();

  if (error || !data) return null;
  return data.result_json as DiagnosisResult;
}

export async function saveDiagnosisHistory(sessionId: string, result: DiagnosisResult): Promise<void> {
  await supabase.from('diagnosis_history').insert({
    session_id: sessionId,
    result_json: result,
    season: result.season,
    body_type: result.bodyType,
  });
}

export async function loadDiagnosisHistory(sessionId: string): Promise<DiagnosisHistoryEntry[]> {
  const { data, error } = await supabase
    .from('diagnosis_history')
    .select('id, diagnosed_at, result_json')
    .eq('session_id', sessionId)
    .order('diagnosed_at', { ascending: false })
    .limit(20);

  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    diagnosedAt: row.diagnosed_at,
    result: row.result_json as DiagnosisResult,
  }));
}

export async function saveWardrobeItem(sessionId: string, item: Omit<WardrobeItem, 'id' | 'createdAt'>): Promise<WardrobeItem | null> {
  const { data, error } = await supabase
    .from('wardrobe_items')
    .insert({
      session_id: sessionId,
      name: item.name,
      category: item.category,
      color: item.color,
      color_hex: item.colorHex ?? '',
    })
    .select()
    .maybeSingle();

  if (error || !data) return null;
  return {
    id: data.id,
    name: data.name,
    category: data.category,
    color: data.color,
    colorHex: data.color_hex,
    createdAt: data.created_at,
  };
}

export async function loadWardrobeItems(sessionId: string): Promise<WardrobeItem[]> {
  const { data, error } = await supabase
    .from('wardrobe_items')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: false });

  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    color: row.color,
    colorHex: row.color_hex,
    createdAt: row.created_at,
  }));
}

export async function deleteWardrobeItem(id: string): Promise<void> {
  await supabase.from('wardrobe_items').delete().eq('id', id);
}

export async function saveCoupleDiagnosis(result: CoupleResult): Promise<string | null> {
  const { data, error } = await supabase
    .from('couple_diagnoses')
    .insert({
      person1_result: result.person1,
      person2_result: result.person2,
      compatibility: result.compatibility,
      shared_colors: result.sharedColors,
      coordinate_advice: result.coordinateAdvice,
    })
    .select('id')
    .maybeSingle();

  if (error || !data) return null;
  return data.id as string;
}
