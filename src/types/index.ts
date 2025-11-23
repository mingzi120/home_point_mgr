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
  created_at: string;
  updated_at: string;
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
  project_name?: string;
  is_cancelled: boolean;
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  type: 'earn' | 'spend';
  default_amount: number;
  description?: string;
  is_active: boolean;
  created_at: string;
}

export interface Task {
  id: number;
  user_id: number;
  name: string;
  score_reward: number;
  is_completed: boolean;
  task_date: string;
  created_at: string;
}

export interface Admin {
  id: number;
  username: string;
  created_at: string;
}

export interface ScoreOperation {
  action: 'earn' | 'spend';
  project_id?: number;
  amount: number;
  reason: string;
  is_manual?: boolean;
}