#!/bin/bash

# 家庭积分管理系统部署脚本
# 用于Ubuntu服务器的自动化部署

set -e

echo "🚀 开始部署家庭积分管理系统..."

# 配置变量
APP_NAME="family-points"
APP_DIR="/home/$USER/$APP_NAME"
REPO_URL="https://github.com/mingzi120/home_point_mgr.git"
NODE_VERSION="18"

# 检查是否以root权限运行
if [[ $EUID -eq 0 ]]; then
   echo "❌ 请不要以root权限运行此脚本"
   exit 1
fi

# 更新系统
echo "📦 更新系统包..."
sudo apt update && sudo apt upgrade -y

# 安装Node.js
echo "📦 安装Node.js $NODE_VERSION..."
curl -fsSL https://deb.nodesource.com/setup_$NODE_VERSION.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装PM2
echo "📦 安装PM2进程管理器..."
sudo npm install -g pm2

# 安装Git
echo "📦 安装Git..."
sudo apt install -y git

# 创建应用目录
echo "📁 创建应用目录..."
mkdir -p $APP_DIR
cd $APP_DIR

# 克隆或更新代码
echo "📥 获取最新代码..."
if [ -d ".git" ]; then
    git pull origin main
else
    git clone $REPO_URL .
fi

# 安装依赖
echo "📦 安装Node.js依赖..."
npm ci --production

# 构建应用
echo "🔨 构建应用..."
npm run build

# 设置环境变量
echo "⚙️  设置环境变量..."
cat > .env << EOF
NODE_ENV=production
DATABASE_URL=postgresql://postgres:35307045@192.168.1.116:5432/family_points
JWT_SECRET=$(openssl rand -base64 32)
PORT=3000
CORS_ORIGIN=*
EOF

# 停止现有进程
echo "🛑 停止现有进程..."
pm2 stop $APP_NAME || true

# 启动应用
echo "🚀 启动应用..."
pm2 start npm --name $APP_NAME -- start -- --port 3000

# 保存PM2配置
echo "💾 保存PM2配置..."
pm2 save

# 设置PM2开机自启
echo "🔧 设置PM2开机自启..."
pm2 startup systemd -u $USER --hp /home/$USER

echo "✅ 部署完成！"
echo "🌐 应用地址: http://localhost:3000"
echo "📊 PM2状态: pm2 status"
echo "📋 PM2日志: pm2 logs $APP_NAME"