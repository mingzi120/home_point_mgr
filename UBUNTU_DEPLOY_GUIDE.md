# Ubuntu服务器部署指南

## 系统要求
- Ubuntu 20.04+ 或 Debian 10+
- 2GB+ RAM
- 10GB+ 磁盘空间

## 快速部署

### 1. 使用自动化脚本部署（推荐）

```bash
# 下载部署脚本
wget https://raw.githubusercontent.com/mingzi120/home_point_mgr/main/deploy.sh

# 赋予执行权限
chmod +x deploy.sh

# 运行部署脚本
./deploy.sh
```

### 2. 手动部署步骤

#### 安装Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### 安装PM2
```bash
sudo npm install -g pm2
```

#### 克隆代码
```bash
git clone https://github.com/mingzi120/home_point_mgr.git
cd home_point_mgr
```

#### 安装依赖
```bash
npm ci --production
```

#### 构建应用
```bash
npm run build
```

#### 配置环境变量
```bash
cat > .env << EOF
NODE_ENV=production
DATABASE_URL=postgresql://postgres:35307045@192.168.1.116:5432/family_points
JWT_SECRET=your-secret-key
PORT=3000
CORS_ORIGIN=*
EOF
```

#### 启动应用
```bash
pm2 start npm --name family-points -- start -- --port 3000
```

## 数据库配置

确保PostgreSQL已安装并运行：
```bash
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

## 防火墙配置

如果使用UFW：
```bash
sudo ufw allow 3000/tcp
sudo ufw enable
```

## 系统服务

查看应用状态：
```bash
pm2 status
pm2 logs family-points
```

## 更新应用

```bash
cd ~/family-points
git pull origin main
npm ci --production
npm run build
pm2 restart family-points
```

## 备份

数据库备份：
```bash
pg_dump family_points > backup_$(date +%Y%m%d_%H%M%S).sql
```

## 故障排除

1. **端口被占用**：检查3000端口是否被占用
2. **数据库连接失败**：检查PostgreSQL配置和网络连接
3. **权限问题**：确保应用有正确的文件权限
4. **内存不足**：检查系统内存使用情况