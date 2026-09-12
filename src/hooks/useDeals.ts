import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDeals, createDeal, updateDealStage, deleteDeal } from '../services/dealsService';
import { Deal, DealStage } from '../types';

export const DEALS_QUERY_KEY = 'deals';

export function useDealsQuery() {
  return useQuery({
    queryKey: [DEALS_QUERY_KEY],
    queryFn: () => getDeals(),
  });
}

export function useCreateDealMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dealData: Omit<Deal, 'id'>) => createDeal(dealData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DEALS_QUERY_KEY] });
    },
  });
}

export function useUpdateDealStageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, stage }: { id: string; stage: DealStage }) =>
      updateDealStage(id, stage),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DEALS_QUERY_KEY] });
    },
  });
}

export function useDeleteDealMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteDeal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DEALS_QUERY_KEY] });
    },
  });
}
