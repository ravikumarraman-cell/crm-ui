import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ProgramParticipant,
  ProgramStage,
  ProgramDetailData,
} from '../types/programs';
import {
  fetchProgramParticipants,
  fetchParticipantDetail,
  updateParticipantStage,
  updateParticipant,
  createParticipant,
  deleteParticipant,
  ParticipantFilterParams,
} from '../services/programsService';

export const PROGRAM_QUERY_KEYS = {
  all: ['programs'] as const,
  participants: (programId: string, params?: ParticipantFilterParams) =>
    ['programs', programId, 'participants', params] as const,
  detail: (id: string | null) => ['programs', 'participant', id] as const,
};

export function useProgramParticipantsQuery(
  programId = 'paramashiva-sena',
  params: ParticipantFilterParams = {}
) {
  return useQuery({
    queryKey: PROGRAM_QUERY_KEYS.participants(programId, params),
    queryFn: () => fetchProgramParticipants(programId, params),
    staleTime: 1000 * 30, // 30 seconds
  });
}

export function useParticipantDetailQuery(participantId: string | null) {
  return useQuery<ProgramDetailData | null>({
    queryKey: PROGRAM_QUERY_KEYS.detail(participantId),
    queryFn: () => (participantId ? fetchParticipantDetail(participantId) : null),
    enabled: !!participantId,
    staleTime: 1000 * 30,
  });
}

export function useUpdateParticipantStageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      participantId,
      newStage,
    }: {
      participantId: string;
      newStage: ProgramStage;
    }) => updateParticipantStage(participantId, newStage),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: PROGRAM_QUERY_KEYS.all });
      queryClient.invalidateQueries({
        queryKey: PROGRAM_QUERY_KEYS.detail(variables.participantId),
      });
    },
  });
}

export function useUpdateParticipantMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      participantId,
      updates,
    }: {
      participantId: string;
      updates: Partial<ProgramParticipant>;
    }) => updateParticipant(participantId, updates),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: PROGRAM_QUERY_KEYS.all });
      queryClient.invalidateQueries({
        queryKey: PROGRAM_QUERY_KEYS.detail(variables.participantId),
      });
    },
  });
}

export function useCreateParticipantMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<ProgramParticipant, 'id'>) =>
      createParticipant(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROGRAM_QUERY_KEYS.all });
    },
  });
}

export function useDeleteParticipantMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (participantId: string) => deleteParticipant(participantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PROGRAM_QUERY_KEYS.all });
    },
  });
}
