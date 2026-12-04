# KnowledgeOS Frontend

KnowledgeOS 前端工程，采用 Vue 3、TypeScript、Vite、Element Plus 和 pnpm Monorepo。

## 目录结构

```text
apps/
  web/              # 用户端 Web 应用
packages/
  api-client/       # 后续沉淀 API 请求封装
  shared/           # 后续沉淀共享类型和工具
```

## 环境要求

- Node.js 22+
- pnpm 10+

## 本地启动

```bash
pnpm install
pnpm dev
```

默认访问地址：`http://localhost:5173`

Vite 已把 `/api` 代理到 `http://localhost:8080`，后端启动后可直接联调。

## 常用命令

```bash
pnpm dev        # 启动开发服务
pnpm typecheck  # TypeScript 类型检查
pnpm build      # 生产构建
pnpm preview    # 预览构建产物
```
