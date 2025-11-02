import { api } from '@/lib/api';
import type { UserSubscriptionResponseDto, CreateUserSubscriptionDto, UpdateUserSubscriptionDto } from '@saas-template/core';

export const userSubscriptionsService = {
  async getAll(): Promise<UserSubscriptionResponseDto[]> {
    const response = await api.get('/user-subscriptions');
    return response.data;
  },

  async getById(id: string): Promise<UserSubscriptionResponseDto> {
    const response = await api.get(`/user-subscriptions/${id}`);
    return response.data;
  },

  async create(data: CreateUserSubscriptionDto): Promise<UserSubscriptionResponseDto> {
    const response = await api.post('/user-subscriptions', data);
    return response.data;
  },

  async update(id: string, data: UpdateUserSubscriptionDto): Promise<UserSubscriptionResponseDto> {
    const response = await api.put(`/user-subscriptions/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/user-subscriptions/${id}`);
  },
};
