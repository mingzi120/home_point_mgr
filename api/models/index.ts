import { InMemoryDB } from '../db/memory';
import { User, Transaction, Project, Task, Admin } from '../types';

export class UserModel {
  static async findAll(): Promise<User[]> {
    return await InMemoryDB.getUsers();
  }

  static async findById(id: number): Promise<User | null> {
    return await InMemoryDB.getUserById(id);
  }

  static async create(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    return await InMemoryDB.createUser(userData);
  }

  static async update(id: number, userData: Partial<User>): Promise<User | null> {
    return await InMemoryDB.updateUser(id, userData);
  }

  static async updateScore(id: number, scoreChange: number, moneyChange: number = 0): Promise<User | null> {
    return await InMemoryDB.updateUserScore(id, scoreChange, moneyChange);
  }

  static async updateTodayStats(id: number, earned: number, spent: number): Promise<void> {
    await InMemoryDB.updateUserTodayStats(id, earned, spent);
  }

  static async resetDailyStats(): Promise<void> {
    // 内存数据库不需要重置，每次重启都会重置
  }
}

export class TransactionModel {
  static async findAll(filters: {
    user_id?: number;
    month?: string;
    limit?: number;
  } = {}): Promise<Transaction[]> {
    const transactions = await InMemoryDB.getTransactions(filters);
    // 添加project_name字段
    return transactions.map(transaction => ({
      ...transaction,
      project_name: transaction.project_id ? 
        projects.find(p => p.id === transaction.project_id)?.name : undefined
    }));
  }

  static async findById(id: number): Promise<Transaction | null> {
    const transaction = await InMemoryDB.getTransactionById(id);
    if (transaction) {
      return {
        ...transaction,
        project_name: transaction.project_id ? 
          projects.find(p => p.id === transaction.project_id)?.name : undefined
      };
    }
    return null;
  }

  static async create(transactionData: Omit<Transaction, 'id' | 'created_at'>): Promise<Transaction> {
    return await InMemoryDB.createTransaction(transactionData);
  }

  static async update(id: number, transactionData: Partial<Transaction>): Promise<Transaction | null> {
    return await InMemoryDB.updateTransaction(id, transactionData);
  }

  static async delete(id: number): Promise<void> {
    await InMemoryDB.deleteTransaction(id);
  }
}

export class ProjectModel {
  static async findAll(filters: { type?: 'earn' | 'spend'; is_active?: boolean } = {}): Promise<Project[]> {
    return await InMemoryDB.getProjects(filters);
  }

  static async findById(id: number): Promise<Project | null> {
    return await InMemoryDB.getProjectById(id);
  }

  static async create(projectData: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    return await InMemoryDB.createProject(projectData);
  }

  static async update(id: number, projectData: Partial<Project>): Promise<Project | null> {
    return await InMemoryDB.updateProject(id, projectData);
  }

  static async delete(id: number): Promise<void> {
    await InMemoryDB.deleteProject(id);
  }
}

export class AdminModel {
  static async findByUsername(username: string): Promise<Admin | null> {
    return await InMemoryDB.getAdminByUsername(username);
  }

  static async create(adminData: Omit<Admin, 'id' | 'created_at'>): Promise<Admin> {
    return await InMemoryDB.createAdmin(adminData);
  }
}