import { create } from 'zustand';
import { User, Transaction, Project } from '@/types';
import { userApi, transactionApi, projectApi } from '@/api';

interface AppState {
  // 用户相关
  users: User[];
  currentUser: User | null;
  
  // 交易记录
  transactions: Transaction[];
  
  // 项目
  earnProjects: Project[];
  spendProjects: Project[];
  
  // 加载状态
  loading: boolean;
  error: string | null;
  
  // 方法
  setUsers: (users: User[]) => void;
  setCurrentUser: (user: User | null) => void;
  setTransactions: (transactions: Transaction[]) => void;
  setEarnProjects: (projects: Project[]) => void;
  setSpendProjects: (projects: Project[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // 异步操作
  fetchUsers: () => Promise<void>;
  fetchUserTransactions: (userId: number, month?: string) => Promise<void>;
  fetchProjects: () => Promise<void>;
  operateScore: (userId: number, action: 'earn' | 'spend', projectId?: number, amount?: number, reason?: string) => Promise<void>;
  updateUser: (userId: number, data: Partial<User>) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  // 初始状态
  users: [],
  currentUser: null,
  transactions: [],
  earnProjects: [],
  spendProjects: [],
  loading: false,
  error: null,
  
  // 设置方法
  setUsers: (users) => set({ users }),
  setCurrentUser: (currentUser) => set({ currentUser }),
  setTransactions: (transactions) => set({ transactions }),
  setEarnProjects: (earnProjects) => set({ earnProjects }),
  setSpendProjects: (spendProjects) => set({ spendProjects }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  // 异步操作
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const users = await userApi.getUsers();
      set({ users, currentUser: users[0] || null });
    } catch (error) {
      set({ error: '获取用户列表失败' });
      console.error('Failed to fetch users:', error);
    } finally {
      set({ loading: false });
    }
  },
  
  fetchUserTransactions: async (userId: number, month?: string) => {
    set({ loading: true, error: null });
    try {
      const transactions = await transactionApi.getTransactions({ 
        user_id: userId, 
        month,
        limit: 10 
      });
      set({ transactions });
    } catch (error) {
      set({ error: '获取交易记录失败' });
      console.error('Failed to fetch transactions:', error);
    } finally {
      set({ loading: false });
    }
  },
  
  fetchProjects: async () => {
    set({ loading: true, error: null });
    try {
      const [earnProjects, spendProjects] = await Promise.all([
        projectApi.getProjects('earn'),
        projectApi.getProjects('spend')
      ]);
      set({ earnProjects, spendProjects });
    } catch (error) {
      set({ error: '获取项目列表失败' });
      console.error('Failed to fetch projects:', error);
    } finally {
      set({ loading: false });
    }
  },
  
  operateScore: async (userId: number, action: 'earn' | 'spend', projectId?: number, amount?: number, reason?: string) => {
    set({ loading: true, error: null });
    try {
      const { earnProjects, spendProjects } = get();
      const projects = action === 'earn' ? earnProjects : spendProjects;
      const project = projectId ? projects.find(p => p.id === projectId) : null;
      
      const operation = {
        action,
        project_id: projectId,
        amount: amount || (project ? project.default_amount : 1),
        reason: reason || (project ? project.name : '手工操作'),
        is_manual: !projectId
      };
      
      const updatedUser = await userApi.operateScore(userId, operation);
      
      // 更新当前用户
      set(state => ({
        currentUser: state.currentUser?.id === userId ? updatedUser : state.currentUser,
        users: state.users.map(user => user.id === userId ? updatedUser : user)
      }));
      
      // 重新获取交易记录
      await get().fetchUserTransactions(userId);
    } catch (error) {
      set({ error: '操作积分失败' });
      console.error('Failed to operate score:', error);
    } finally {
      set({ loading: false });
    }
  },
  
  updateUser: async (userId: number, data: Partial<User>) => {
    set({ loading: true, error: null });
    try {
      const updatedUser = await userApi.updateUser(userId, data);
      set(state => ({
        currentUser: state.currentUser?.id === userId ? updatedUser : state.currentUser,
        users: state.users.map(user => user.id === userId ? updatedUser : user)
      }));
    } catch (error) {
      set({ error: '更新用户信息失败' });
      console.error('Failed to update user:', error);
    } finally {
      set({ loading: false });
    }
  },
}));