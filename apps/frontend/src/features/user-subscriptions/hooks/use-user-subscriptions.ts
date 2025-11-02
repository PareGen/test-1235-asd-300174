import type { CreateUserSubscriptionDto, UpdateUserSubscriptionDto } from '@saas-template/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { userSubscriptionsService } from '../services';

const USERSUBSCRIPTION_KEY = ['user-subscriptions'];

export function useUserSubscriptions() {
  return useQuery({
    queryKey: USERSUBSCRIPTION_KEY,
    queryFn: () => userSubscriptionsService.getAll(),
  });
}

export function useUserSubscription(id: string) {
  return useQuery({
    queryKey: [...USERSUBSCRIPTION_KEY, id],
    queryFn: () => userSubscriptionsService.getById(id),
    enabled: !!id,
  });
}

export function useCreateUserSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateUserSubscriptionDto) => userSubscriptionsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERSUBSCRIPTION_KEY });
    },
  });
}

export function useUpdateUserSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserSubscriptionDto }) =>
      userSubscriptionsService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERSUBSCRIPTION_KEY });
    },
  });
}

export function useDeleteUserSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userSubscriptionsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERSUBSCRIPTION_KEY });
    },
  });
}
