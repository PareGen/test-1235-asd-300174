import type { CreateSubscriptionPlanDto, UpdateSubscriptionPlanDto } from '@saas-template/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { subscriptionPlansService } from '../services';

const SUBSCRIPTIONPLAN_KEY = ['subscription-plans'];

export function useSubscriptionPlans() {
  return useQuery({
    queryKey: SUBSCRIPTIONPLAN_KEY,
    queryFn: () => subscriptionPlansService.getAll(),
  });
}

export function useSubscriptionPlan(id: string) {
  return useQuery({
    queryKey: [...SUBSCRIPTIONPLAN_KEY, id],
    queryFn: () => subscriptionPlansService.getById(id),
    enabled: !!id,
  });
}

export function useCreateSubscriptionPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSubscriptionPlanDto) => subscriptionPlansService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTIONPLAN_KEY });
    },
  });
}

export function useUpdateSubscriptionPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSubscriptionPlanDto }) =>
      subscriptionPlansService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTIONPLAN_KEY });
    },
  });
}

export function useDeleteSubscriptionPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => subscriptionPlansService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SUBSCRIPTIONPLAN_KEY });
    },
  });
}
