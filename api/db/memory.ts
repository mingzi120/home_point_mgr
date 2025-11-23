import { User, Transaction, Project, Admin } from '../types';

// 内存数据库
let users: User[] = [
  {
    id: 1,
    name: '小明',
    avatar: '👦',
    current_score: 100,
    current_money: 50,
    today_earned: 0,
    today_spent: 0,
    today_tasks_completed: 0,
    today_tasks_total: 0,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01')
  },
  {
    id: 2,
    name: '小红',
    avatar: '👧',
    current_score: 150,
    current_money: 75,
    today_earned: 0,
    today_spent: 0,
    today_tasks_completed: 0,
    today_tasks_total: 0,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01')
  },
  {
    id: 3,
    name: '小刚',
    avatar: '👶',
    current_score: 80,
    current_money: 30,
    today_earned: 0,
    today_spent: 0,
    today_tasks_completed: 0,
    today_tasks_total: 0,
    created_at: new Date('2024-01-01'),
    updated_at: new Date('2024-01-01')
  }
];

let transactions: Transaction[] = [];

let projects: Project[] = [
  {
    id: 1,
    name: '完成任务',
    type: 'earn',
    default_amount: 10,
    description: '完成指定的日常任务',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 2,
    name: '帮助家务',
    type: 'earn',
    default_amount: 15,
    description: '帮助家人做家务',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 3,
    name: '学习进步',
    type: 'earn',
    default_amount: 20,
    description: '在学习上取得进步',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 4,
    name: '良好行为',
    type: 'earn',
    default_amount: 5,
    description: '表现良好的行为',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 5,
    name: '购买玩具',
    type: 'spend',
    default_amount: 50,
    description: '用积分购买玩具',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 6,
    name: '购买零食',
    type: 'spend',
    default_amount: 20,
    description: '用积分购买零食',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 7,
    name: '看电视时间',
    type: 'spend',
    default_amount: 30,
    description: '用积分兑换看电视时间',
    is_active: true,
    created_at: new Date('2024-01-01')
  },
  {
    id: 8,
    name: '玩游戏时间',
    type: 'spend',
    default_amount: 40,
    description: '用积分兑换玩游戏时间',
    is_active: true,
    created_at: new Date('2024-01-01')
  }
];

let admins: Admin[] = [];

let nextUserId = 4;
let nextTransactionId = 1;
let nextProjectId = 9;

export class InMemoryDB {
  // User methods
  static async getUsers(): Promise<User[]> {
    return [...users];
  }

  static async getUserById(id: number): Promise<User | null> {
    return users.find(user => user.id === id) || null;
  }

  static async createUser(userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    const newUser: User = {
      id: nextUserId++,
      ...userData,
      created_at: new Date(),
      updated_at: new Date()
    };
    users.push(newUser);
    return newUser;
  }

  static async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    users[userIndex] = {
      ...users[userIndex],
      ...userData,
      updated_at: new Date()
    };
    return users[userIndex];
  }

  static async updateUserScore(id: number, scoreChange: number, moneyChange: number = 0): Promise<User | null> {
    const user = await this.getUserById(id);
    if (!user) return null;
    
    user.current_score += scoreChange;
    user.current_money += moneyChange;
    user.updated_at = new Date();
    
    return user;
  }

  static async updateUserTodayStats(id: number, earned: number, spent: number): Promise<void> {
    const user = await this.getUserById(id);
    if (user) {
      user.today_earned += earned;
      user.today_spent += spent;
      user.updated_at = new Date();
    }
  }

  // Transaction methods
  static async getTransactions(filters: {
    user_id?: number;
    month?: string;
    limit?: number;
  } = {}): Promise<Transaction[]> {
    let filteredTransactions = [...transactions];
    
    if (filters.user_id) {
      filteredTransactions = filteredTransactions.filter(t => t.user_id === filters.user_id);
    }
    
    if (filters.month) {
      const targetMonth = new Date(filters.month + '-01');
      filteredTransactions = filteredTransactions.filter(t => {
        const transactionDate = new Date(t.created_at);
        return (
          transactionDate.getMonth() === targetMonth.getMonth() &&
          transactionDate.getFullYear() === targetMonth.getFullYear()
        );
      });
    }
    
    filteredTransactions.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
    
    if (filters.limit) {
      filteredTransactions = filteredTransactions.slice(0, filters.limit);
    }
    
    return filteredTransactions;
  }

  static async getTransactionById(id: number): Promise<Transaction | null> {
    return transactions.find(t => t.id === id) || null;
  }

  static async createTransaction(transactionData: Omit<Transaction, 'id' | 'created_at'>): Promise<Transaction> {
    const newTransaction: Transaction = {
      id: nextTransactionId++,
      ...transactionData,
      created_at: new Date()
    };
    transactions.push(newTransaction);
    return newTransaction;
  }

  static async updateTransaction(id: number, transactionData: Partial<Transaction>): Promise<Transaction | null> {
    const transactionIndex = transactions.findIndex(t => t.id === id);
    if (transactionIndex === -1) return null;
    
    transactions[transactionIndex] = {
      ...transactions[transactionIndex],
      ...transactionData
    };
    return transactions[transactionIndex];
  }

  static async deleteTransaction(id: number): Promise<void> {
    const transactionIndex = transactions.findIndex(t => t.id === id);
    if (transactionIndex !== -1) {
      transactions.splice(transactionIndex, 1);
    }
  }

  // Project methods
  static async getProjects(filters: { type?: 'earn' | 'spend'; is_active?: boolean } = {}): Promise<Project[]> {
    let filteredProjects = [...projects];
    
    if (filters.type) {
      filteredProjects = filteredProjects.filter(p => p.type === filters.type);
    }
    
    if (filters.is_active !== undefined) {
      filteredProjects = filteredProjects.filter(p => p.is_active === filters.is_active);
    }
    
    return filteredProjects;
  }

  static async getProjectById(id: number): Promise<Project | null> {
    return projects.find(p => p.id === id) || null;
  }

  static async createProject(projectData: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    const newProject: Project = {
      id: nextProjectId++,
      ...projectData,
      created_at: new Date()
    };
    projects.push(newProject);
    return newProject;
  }

  static async updateProject(id: number, projectData: Partial<Project>): Promise<Project | null> {
    const projectIndex = projects.findIndex(p => p.id === id);
    if (projectIndex === -1) return null;
    
    projects[projectIndex] = {
      ...projects[projectIndex],
      ...projectData
    };
    return projects[projectIndex];
  }

  static async deleteProject(id: number): Promise<void> {
    const projectIndex = projects.findIndex(p => p.id === id);
    if (projectIndex !== -1) {
      projects.splice(projectIndex, 1);
    }
  }

  // Admin methods
  static async getAdminByUsername(username: string): Promise<Admin | null> {
    return admins.find(a => a.username === username) || null;
  }

  static async createAdmin(adminData: Omit<Admin, 'id' | 'created_at'>): Promise<Admin> {
    const newAdmin: Admin = {
      id: 1,
      ...adminData,
      created_at: new Date()
    };
    admins = [newAdmin]; // 只保留一个管理员
    return newAdmin;
  }
}