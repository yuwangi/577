# WeChat Chat Assistant

## 🛠 技术栈
- Frontend: Taro + React + TailwindCSS
- Backend: Spring Boot 3 + Spring Data JPA
- Database: MySQL 8.0 + Redis 7

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在根目录执行：`docker compose up --build`
3. 等待容器启动完成...
4. 小程序启动: 
  - `cd frontend`
  - `npm run dev:weapp`
  - 打开微信开发者工具
  - 打开项目
  - 打开 `frontend` 目录
  - 点击 `编译` 按钮
  - 点击 `预览` 按钮

## 🔗 服务地址 (Services)
- Frontend (H5 Preview): http://localhost:3577
- Backend API: http://localhost:8577
- Database: localhost:3306 (user: root / pass: password)

## 🧪 测试账号
- 本项目主要使用微信授权登录。
- H5 预览模式下会自动模拟登录账户：
  - OpenID: `h5-mock-openid`
  - 昵称: 微信用户
