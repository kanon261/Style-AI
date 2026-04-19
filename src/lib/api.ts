import type { DiagnosisInput, DiagnosisResult } from '../types/diagnosis';
import { generateLocalDiagnosis } from './diagnosisEngine';
import { saveDiagnosisForShare } from './share';

export async function generateDiagnosis(input: DiagnosisInput): Promise<DiagnosisResult> {
  await new Promise(resolve => setTimeout(resolve, 1400));
  const result = generateLocalDiagnosis(input);
  const shareId = await saveDiagnosisForShare(result);
  return { ...result, shareId: shareId ?? undefined };
}
