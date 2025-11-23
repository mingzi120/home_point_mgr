import axios from 'axios';
import { User, Transaction, Project, ScoreOperation } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 用户相关API
export const userApi = {
  getUsers: async (): Promise<User[]> => {
    const response = await api.get('/users');
    return response.data;
  },

  getUser: async (id: number): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  updateUser: async (id: number, data: Partial<User>): Promise<User> => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  operateScore: async (userId: number, operation: ScoreOperation): Promise<User> => {
    const response = await api.post(`/users/${userId}/score`, operation);
    return response.data;
  },

  operateMoney: async (userId: number, operation: ScoreOperation): Promise<User> => {
    const response = await api.post(`/users/${userId}/money`, operation);
    return response.data;
  },
};

// 交易记录API
export const transactionApi = {
  getTransactions: async (params?: {
    user_id?: number;
    month?: string;
    limit?: number;
  }): Promise<Transaction[]> => {
    const response = await api.get('/transactions', { params });
    return response.data;
  },

  updateTransaction: async (id: number, data: Partial<Transaction>): Promise<Transaction> => {
    const response = await api.put(`/transactions/${id}`, data);
    return response.data;
  },

  deleteTransaction: async (id: number): Promise<void> => {
    await api.delete(`/transactions/${id}`);
  },
};

// 项目API
export const projectApi = {
  getProjects: async (type?: 'earn' | 'spend'): Promise<Project[]> => {
    const params = type ? { type } : {};
    const response = await api.get('/projects', { params });
    return response.data;
  },

  createProject: async (data: Omit<Project, 'id' | 'created_at'>): Promise<Project> => {
    const response = await api.post('/projects', data);
    return response.data;
  },

  updateProject: async (id: number, data: Partial<Project>): Promise<Project> => {
    const response = await api.put(`/projects/${id}`, data);
    return response.data;
  },

  deleteProject: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`);
  },
};

// 管理员API
export const adminApi = {
  login: async (password: string): Promise<{ token: string; admin: any }> => {
    const response = await api.post('/admin/login', { password });
    return response.data;
  },
};

export default api;