# GitHub Actions 部署配置指南

## 需要配置的GitHub Secrets

在GitHub仓库设置中添加以下密钥：

1. **SERVER_HOST**: 你的Ubuntu服务器IP地址 (192.168.1.116)
2. **SERVER_USER**: SSH用户名
3. **SERVER_PASSWORD**: SSH密码
4. **JWT_SECRET**: JWT密钥，用于生产环境
5. **CORS_ORIGIN**: 允许的CORS源地址

## 配置步骤

1. 进入GitHub仓库页面
2. 点击 Settings -> Secrets and variables -> Actions
3. 点击 "New repository secret" 添加上述密钥
4. 推送代码到main分支将自动触发部署

## 服务器准备

确保Ubuntu服务器已安装：
- Node.js 18+
- PM2 (npm install -g pm2)
- Git
- PostgreSQL (已配置)