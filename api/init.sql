-- 创建数据库
CREATE DATABASE IF NOT EXISTS family_points;

-- 使用数据库
\c family_points;

-- 创建用户表
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avatar TEXT,
    current_score INTEGER DEFAULT 0,
    current_money INTEGER DEFAULT 0,
    today_earned INTEGER DEFAULT 0,
    today_spent INTEGER DEFAULT 0,
    today_tasks_completed INTEGER DEFAULT 0,
    today_tasks_total INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建交易记录表
CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    project_id INTEGER REFERENCES projects(id),
    type VARCHAR(10) CHECK (type IN ('earn', 'spend')),
    score_change INTEGER NOT NULL,
    score_balance INTEGER NOT NULL,
    money_change INTEGER DEFAULT 0,
    money_balance INTEGER NOT NULL,
    reason VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_cancelled BOOLEAN DEFAULT FALSE
);

-- 创建积分项目表
CREATE TABLE IF NOT EXISTS projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(10) CHECK (type IN ('earn', 'spend')),
    default_amount INTEGER NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建任务表
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    score_reward INTEGER DEFAULT 0,
    is_completed BOOLEAN DEFAULT FALSE,
    task_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建管理员表
CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_name ON users(name);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(DATE(created_at));
CREATE INDEX IF NOT EXISTS idx_projects_type ON projects(type);
CREATE INDEX IF NOT EXISTS idx_projects_active ON projects(is_active);
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_date ON tasks(task_date);

-- 插入默认数据
INSERT INTO users (name, avatar, current_score, current_money) VALUES 
('小明', '👦', 100, 50),
('小红', '👧', 150, 75),
('小刚', '👶', 80, 30);

INSERT INTO projects (name, type, default_amount, description) VALUES 
('完成任务', 'earn', 10, '完成指定的日常任务'),
('帮助家务', 'earn', 15, '帮助家人做家务'),
('学习进步', 'earn', 20, '在学习上取得进步'),
('良好行为', 'earn', 5, '表现良好的行为'),
('购买玩具', 'spend', 50, '用积分购买玩具'),
('购买零食', 'spend', 20, '用积分购买零食'),
('看电视时间', 'spend', 30, '用积分兑换看电视时间'),
('玩游戏时间', 'spend', 40, '用积分兑换玩游戏时间');

INSERT INTO tasks (user_id, name, score_reward) VALUES 
(1, '整理房间', 10),
(1, '完成作业', 15),
(1, '帮忙洗碗', 8),
(2, '练习钢琴', 20),
(2, '阅读课外书', 12),
(2, '运动锻炼', 10),
(3, '画画', 8),
(3, '堆积木', 6),
(3, '唱歌', 5);