import { api } from '@/lib/api';
import type { SubscriptionPlanResponseDto, CreateSubscriptionPlanDto, UpdateSubscriptionPlanDto } from '@saas-template/core';

export const subscriptionPlansService = {
  async getAll(): Promise<SubscriptionPlanResponseDto[]> {
    const response = await api.get('/subscription-plans');
    return response.data;
  },

  async getById(id: string): Promise<SubscriptionPlanResponseDto> {
    const response = await api.get(`/subscription-plans/${id}`);
    return response.data;
  },

  async create(data: CreateSubscriptionPlanDto): Promise<SubscriptionPlanResponseDto> {
    const response = await api.post('/subscription-plans', data);
    return response.data;
  },

  async update(id: string, data: UpdateSubscriptionPlanDto): Promise<SubscriptionPlanResponseDto> {
    const response = await api.put(`/subscription-plans/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/subscription-plans/${id}`);
  },
};
