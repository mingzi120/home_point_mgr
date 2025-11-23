# 🚀 家庭积分管理系统 - 完整部署指南

## 📋 部署概述

本系统支持以下部署方式：
- ✅ **局域网Ubuntu服务器部署**（推荐）
- ✅ **GitHub Actions CI/CD自动化部署**
- ✅ **Docker容器化部署**
- ✅ **手动部署**

## 🔧 已完成配置

### 1. 数据库配置 ✅
- 已配置PostgreSQL连接：192.168.1.116:5432
- 数据库连接字符串已更新
- 支持生产环境配置

### 2. GitHub仓库配置 ✅
- 仓库地址：https://github.com/mingzi120/home_point_mgr
- GitHub Actions工作流已创建
- 支持自动测试和部署

### 3. CI/CD配置 ✅
- 自动测试和构建
- 自动部署到Ubuntu服务器
- PM2进程管理集成

### 4. Docker支持 ✅
- Dockerfile已创建
- Docker Compose配置完成
- 支持一键容器化部署

## 🚀 部署步骤

### 步骤1：推送到GitHub（已完成）
```bash
# 代码已提交到本地Git仓库
# 需要推送到GitHub（需要GitHub凭据）
git push -u origin main
```

### 步骤2：配置GitHub Secrets
在GitHub仓库设置中添加以下密钥：
- `SERVER_HOST`: 192.168.1.116
- `SERVER_USER`: 你的Ubuntu用户名
- `SERVER_PASSWORD`: 你的Ubuntu密码
- `JWT_SECRET`: 随机生成的JWT密钥
- `CORS_ORIGIN`: 允许的跨域源

### 步骤3：Ubuntu服务器准备
```bash
# 在Ubuntu服务器上运行部署脚本
wget https://raw.githubusercontent.com/mingzi120/home_point_mgr/main/deploy.sh
chmod +x deploy.sh
./deploy.sh
```

### 步骤4：验证部署
- 访问：http://192.168.1.116:3000
- 查看日志：`pm2 logs family-points`
- 管理进程：`pm2 status`

## 📊 系统监控

### PM2命令
```bash
pm2 status          # 查看状态
pm2 logs            # 查看日志
pm2 restart all     # 重启所有应用
pm2 stop all        # 停止所有应用
```

### 数据库监控
```bash
# 查看PostgreSQL状态
sudo systemctl status postgresql

# 查看数据库连接
sudo -u postgres psql -c "SELECT * FROM pg_stat_activity;"
```

## 🔒 安全建议

1. **修改默认密码**：更新数据库密码
2. **配置防火墙**：只开放必要端口
3. **使用HTTPS**：配置SSL证书
4. **定期备份**：设置自动备份脚本
5. **更新系统**：保持系统和依赖更新

## 🔄 自动化更新

### GitHub Actions自动部署
- 推送代码到main分支自动触发部署
- 自动运行测试和构建
- 自动重启应用服务

### 手动更新
```bash
cd ~/family-points
git pull origin main
npm ci --production
npm run build
pm2 restart family-points
```

## 📞 技术支持

### 常见问题
1. **端口冲突**：检查3000端口是否被占用
2. **数据库连接失败**：验证PostgreSQL配置
3. **权限问题**：检查文件和目录权限
4. **内存不足**：监控系统资源使用

### 日志查看
```bash
# 应用日志
pm2 logs family-points

# 系统日志
sudo journalctl -f

# Nginx日志（如果使用）
sudo tail -f /var/log/nginx/error.log
```

## 🎯 下一步计划

1. 配置HTTPS证书
2. 设置自动备份
3. 添加监控告警
4. 优化性能
5. 添加更多功能

---

**系统已准备就绪！** 🎉
**数据库已连接** ✅
**CI/CD已配置** ✅
**部署脚本已创建** ✅

现在只需要：
1. 推送代码到GitHub
2. 在Ubuntu服务器运行部署脚本
3. 享受你的家庭积分管理系统！