import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserModel, TransactionModel, ProjectModel, AdminModel } from '../models';
import { User, Transaction, Project, ScoreOperation } from '../types';

export class UserService {
  static async getAllUsers(): Promise<User[]> {
    return await UserModel.findAll();
  }

  static async getUserById(id: number): Promise<User | null> {
    return await UserModel.findById(id);
  }

  static async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
    return await UserModel.update(id, userData);
  }

  static async operateScore(userId: number, operation: ScoreOperation): Promise<User> {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new Error('用户不存在');
    }

    const newScoreBalance = user.current_score + (operation.action === 'earn' ? operation.amount : -operation.amount);
    const newMoneyBalance = user.current_money + (operation.money_change || 0);

    if (newScoreBalance < 0) {
      throw new Error('积分余额不足');
    }

    // 创建交易记录
    await TransactionModel.create({
      user_id: userId,
      project_id: operation.project_id || null,
      type: operation.action,
      score_change: operation.action === 'earn' ? operation.amount : -operation.amount,
      score_balance: newScoreBalance,
      money_change: operation.money_change || 0,
      money_balance: newMoneyBalance,
      reason: operation.reason,
      is_cancelled: false
    });

    // 更新用户积分和余额
    const updatedUser = await UserModel.updateScore(userId, 
      operation.action === 'earn' ? operation.amount : -operation.amount,
      operation.money_change || 0
    );

    // 更新今日统计
    if (operation.action === 'earn') {
      await UserModel.updateTodayStats(userId, operation.amount, 0);
    } else {
      await UserModel.updateTodayStats(userId, 0, operation.amount);
    }

    return updatedUser!;
  }

  static async operateMoney(userId: number, operation: ScoreOperation): Promise<User> {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new Error('用户不存在');
    }

    const newMoneyBalance = user.current_money + (operation.action === 'earn' ? operation.amount : -operation.amount);

    if (newMoneyBalance < 0) {
      throw new Error('余额不足');
    }

    // 创建交易记录
    await TransactionModel.create({
      user_id: userId,
      project_id: operation.project_id || null,
      type: operation.action,
      score_change: 0,
      score_balance: user.current_score,
      money_change: operation.action === 'earn' ? operation.amount : -operation.amount,
      money_balance: newMoneyBalance,
      reason: operation.reason,
      is_cancelled: false
    });

    // 更新用户余额
    const updatedUser = await UserModel.updateScore(userId, 0, 
      operation.action === 'earn' ? operation.amount : -operation.amount
    );

    return updatedUser!;
  }
}

export class TransactionService {
  static async getTransactions(filters: {
    user_id?: number;
    month?: string;
    limit?: number;
  } = {}): Promise<Transaction[]> {
    return await TransactionModel.findAll(filters);
  }

  static async getTransactionById(id: number): Promise<Transaction | null> {
    return await TransactionModel.findById(id);
  }

  static async updateTransaction(id: number, data: Partial<Transaction>): Promise<Transaction | null> {
    return await TransactionModel.update(id, data);
  }

  static async deleteTransaction(id: number): Promise<void> {
    await TransactionModel.delete(id);
  }
}

export class ProjectService {
  static async getAllProjects(filters: { type?: 'earn' | 'spend'; is_active?: boolean } = {}): Promise<Project[]> {
    return await ProjectModel.findAll(filters);
  }

  static async getProjectById(id: number): Promise<Project | null> {
    return await ProjectModel.findById(id);
  }

  static async createProject(projectData: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    return await ProjectModel.create(projectData);
  }

  static async updateProject(id: number, projectData: Partial<Project>): Promise<Project | null> {
    return await ProjectModel.update(id, projectData);
  }

  static async deleteProject(id: number): Promise<void> {
    await ProjectModel.delete(id);
  }
}

export class AdminService {
  static async login(password: string): Promise<{ token: string; admin: any }> {
    const admin = await AdminModel.findByUsername('admin');
    if (!admin) {
      throw new Error('管理员不存在');
    }

    const isValidPassword = await bcrypt.compare(password, admin.password_hash);
    if (!isValidPassword) {
      throw new Error('密码错误');
    }

    const token = jwt.sign(
      { adminId: admin.id, username: admin.username },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '24h' }
    );

    const { password_hash, ...adminWithoutPassword } = admin;
    return { token, admin: adminWithoutPassword };
  }

  static async initializeAdmin(): Promise<void> {
    const existingAdmin = await AdminModel.findByUsername('admin');
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin', 10);
      await AdminModel.create({
        username: 'admin',
        password_hash: hashedPassword
      });
    }
  }
}