export interface User {
  id: number;
  name: string;
  avatar?: string;
  current_score: number;
  current_money: number;
  today_earned: number;
  today_spent: number;
  today_tasks_completed: number;
  today_tasks_total: number;
  created_at: Date;
  updated_at: Date;
}

export interface Transaction {
  id: number;
  user_id: number;
  project_id?: number;
  type: 'earn' | 'spend';
  score_change: number;
  score_balance: number;
  money_change: number;
  money_balance: number;
  reason: string;
  created_at: Date;
  is_cancelled: boolean;
}

export interface Project {
  id: number;
  name: string;
  type: 'earn' | 'spend';
  default_amount: number;
  description?: string;
  is_active: boolean;
  created_at: Date;
}

export interface Task {
  id: number;
  user_id: number;
  name: string;
  score_reward: number;
  is_completed: boolean;
  task_date: Date;
  created_at: Date;
}

export interface Admin {
  id: number;
  username: string;
  password_hash: string;
  created_at: Date;
}

export interface ScoreOperation {
  action: 'earn' | 'spend';
  project_id?: number;
  amount: number;
  reason: string;
  is_manual?: boolean;
}