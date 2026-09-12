/**
 * Programs Service for Nithyananda CRM
 * 
 * Provides unified, production-ready data operations for Programs, Pipelines,
 * Signups, Attendance, Assessments, and Participant Profiles.
 * 
 * Seamlessly integrates with real backend REST endpoints while offering
 * rock-solid offline fallback and local state persistence.
 */

import {
  ProgramParticipant,
  ProgramStage,
  ProgramDetailData,
  ProgramMode,
} from '../types/programs';
import { MOCK_PROGRAM_PARTICIPANTS } from '../mocks/mockPrograms';
import { apiClient } from './apiClient';
import { buildParticipantDetailData } from '../utils/programsHelper';

const STORAGE_KEY = 'nithyananda_crm_programs_participants_v1';
const STAGE_OVERRIDES_KEY = 'nithyananda_crm_programs_stage_overrides_v1';

export interface ParticipantFilterParams {
  search?: string;
  mode?: ProgramMode | 'All';
  season?: string | 'All';
  stage?: ProgramStage | 'All';
  quickFilter?: 'All' | 'New' | 'Active' | 'Needs action' | 'Completed';
  sortBy?: 'name' | 'signupDate' | 'days' | 'att' | 'seva' | 'due';
  sortOrder?: 'asc' | 'desc';
}

export function getStoredParticipants(): ProgramParticipant[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_PROGRAM_PARTICIPANTS));
      return MOCK_PROGRAM_PARTICIPANTS;
    }
    return JSON.parse(raw);
  } catch {
    return MOCK_PROGRAM_PARTICIPANTS;
  }
}

export function saveStoredParticipants(participants: ProgramParticipant[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(participants));
  } catch (e) {
    console.warn('Unable to persist participants to localStorage', e);
  }
}

export function getStoredStageOverrides(): Record<string, ProgramStage> {
  try {
    const raw = localStorage.getItem(STAGE_OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveStoredStageOverrides(overrides: Record<string, ProgramStage>): void {
  try {
    localStorage.setItem(STAGE_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch (e) {
    console.warn('Unable to persist stage overrides', e);
  }
}

export async function fetchProgramParticipants(
  programId = 'paramashiva-sena',
  params: ParticipantFilterParams = {}
): Promise<{ participants: ProgramParticipant[]; total: number }> {
  try {
    const query = new URLSearchParams();
    if (params.search) query.set('search', params.search);
    if (params.mode && params.mode !== 'All') query.set('mode', params.mode);
    if (params.season && params.season !== 'All') query.set('season', params.season);
    if (params.stage && params.stage !== 'All') query.set('stage', params.stage);
    if (params.sortBy) query.set('sortBy', params.sortBy);
    if (params.sortOrder) query.set('sortOrder', params.sortOrder);

    const queryString = query.toString();
    const endpoint = `/api/programs/${programId}/participants${queryString ? `?${queryString}` : ''}`;
    const data = await apiClient.get<{ participants: ProgramParticipant[]; total: number }>(endpoint);
    if (data && Array.isArray(data.participants)) {
      return data;
    }
  } catch (err) {
    if (!apiClient.isMockFallbackEnabled()) {
      throw err;
    }
  }

  // Fallback to local storage
  let list = getStoredParticipants();
  const overrides = getStoredStageOverrides();

  // Apply stage overrides to list
  list = list.map((p) => ({
    ...p,
    stage: overrides[p.id] || p.stage,
  }));

  if (params.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.season.toLowerCase().includes(q)
    );
  }

  if (params.mode && params.mode !== 'All') {
    list = list.filter((p) => p.mode === params.mode);
  }

  if (params.season && params.season !== 'All') {
    list = list.filter((p) => p.season === params.season);
  }

  if (params.stage && params.stage !== 'All') {
    list = list.filter((p) => p.stage === params.stage);
  }

  if (params.quickFilter === 'New') {
    list = list.filter((p) => p.days <= 7 && ['Enquiry', 'Application', 'Screening'].includes(p.stage));
  } else if (params.quickFilter === 'Active') {
    list = list.filter((p) => p.stage === 'Active seva');
  } else if (params.quickFilter === 'Needs action') {
    list = list.filter(
      (p) =>
        p.stage === 'On hold' ||
        p.due > 0 ||
        (p.stage === 'Screening' && p.days > 5) ||
        (p.stage === 'Active seva' && p.att < 65)
    );
  } else if (params.quickFilter === 'Completed') {
    list = list.filter((p) => p.stage === 'Completed');
  }

  if (params.sortBy) {
    list.sort((a, b) => {
      const valA = a[params.sortBy!] ?? '';
      const valB = b[params.sortBy!] ?? '';
      if (typeof valA === 'number' && typeof valB === 'number') {
        return params.sortOrder === 'asc' ? valA - valB : valB - valA;
      }
      const comp = String(valA).localeCompare(String(valB));
      return params.sortOrder === 'asc' ? comp : -comp;
    });
  }

  return { participants: list, total: list.length };
}

export async function fetchParticipantDetail(
  participantId: string
): Promise<ProgramDetailData | null> {
  try {
    const data = await apiClient.get<ProgramDetailData>(
      `/api/programs/participants/${participantId}`
    );
    if (data && data.id) return data;
  } catch (err) {
    if (!apiClient.isMockFallbackEnabled()) {
      throw err;
    }
  }

  const list = getStoredParticipants();
  const participant = list.find((p) => p.id === participantId);
  if (!participant) return null;

  const overrides = getStoredStageOverrides();
  const currentStage = overrides[participant.id] || participant.stage;
  return buildParticipantDetailData(participant, currentStage);
}

export async function updateParticipantStage(
  participantId: string,
  newStage: ProgramStage
): Promise<ProgramParticipant> {
  try {
    const result = await apiClient.patch<ProgramParticipant>(
      `/api/programs/participants/${participantId}/stage`,
      { stage: newStage }
    );
    if (result && result.id) return result;
  } catch (err) {
    if (!apiClient.isMockFallbackEnabled()) {
      throw err;
    }
  }

  // Local persistence update
  const overrides = getStoredStageOverrides();
  overrides[participantId] = newStage;
  saveStoredStageOverrides(overrides);

  const list = getStoredParticipants();
  const updatedList = list.map((p) =>
    p.id === participantId ? { ...p, stage: newStage } : p
  );
  saveStoredParticipants(updatedList);

  const target = updatedList.find((p) => p.id === participantId)!;
  return target;
}

export async function updateParticipant(
  participantId: string,
  updates: Partial<ProgramParticipant>
): Promise<ProgramParticipant> {
  try {
    const result = await apiClient.patch<ProgramParticipant>(
      `/api/programs/participants/${participantId}`,
      updates
    );
    if (result && result.id) return result;
  } catch (err) {
    if (!apiClient.isMockFallbackEnabled()) {
      throw err;
    }
  }

  const list = getStoredParticipants();
  const updatedList = list.map((p) =>
    p.id === participantId ? { ...p, ...updates } : p
  );
  saveStoredParticipants(updatedList);

  return updatedList.find((p) => p.id === participantId)!;
}

export async function createParticipant(
  data: Omit<ProgramParticipant, 'id'>
): Promise<ProgramParticipant> {
  try {
    const result = await apiClient.post<ProgramParticipant>(
      '/api/programs/participants',
      data
    );
    if (result && result.id) return result;
  } catch (err) {
    if (!apiClient.isMockFallbackEnabled()) {
      throw err;
    }
  }

  const list = getStoredParticipants();
  const newId = `ps-${String(list.length + 1).padStart(2, '0')}`;
  const newParticipant: ProgramParticipant = {
    ...data,
    id: newId,
  };

  const updatedList = [newParticipant, ...list];
  saveStoredParticipants(updatedList);

  return newParticipant;
}

export async function deleteParticipant(participantId: string): Promise<boolean> {
  try {
    await apiClient.delete(`/api/programs/participants/${participantId}`);
    return true;
  } catch (err) {
    if (!apiClient.isMockFallbackEnabled()) {
      throw err;
    }
  }

  const list = getStoredParticipants();
  const updated = list.filter((p) => p.id !== participantId);
  saveStoredParticipants(updated);

  const overrides = getStoredStageOverrides();
  delete overrides[participantId];
  saveStoredStageOverrides(overrides);

  return true;
}
