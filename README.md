# Fullstack Hello World (Full-CRUD Edition)

这是一个为后端 Java 工程师精心准备的现代全栈开发学习项目。它模拟了真实的后端开发流程，但使用了 Next.js 最新的全栈技术栈。

## 快速开始

1. **环境准备**: 确保本地 MySQL 正在运行，并创建数据库 `fullstack_hello`。
2. **配置文件**: 检查并根据需要更新 `.env` 中的 `DATABASE_URL`。
3. **安装依赖**: `pnpm install`
4. **启动项目**: `pnpm dev`
5. **深入学习**: 请深度阅读 [DOCS.md](./DOCS.md)，了解数据从数据库到页面的全链路流转。

## 核心学习记录 (2026-01-06)

本节通过解决实际报错和增加 CRUD 功能，深度掌握了以下知识点：

### 1. Prisma 7 深度适配
- **Driver Adapter 模式**: 学习了如何使用 `@prisma/adapter-mariadb` 解决 Next.js 环境下的引擎冲突问题 (`engine type "client"`)。
- **连接池管理**: 为避免 Java 工程师常见的“连接池爆满”问题，实现了 Prisma Client 的单例模式。

### 2. 完整 CRUD 功能实现
- **Create**: 使用 Server Action 直接处理 Form Data。
- **Read**: 在 Server Component 中直接进行异步数据库查询，实现秒开。
- **Update**: 集成 Shadcn/UI 的 `Dialog` 组件，实现行内编辑。
- **Delete**: 实现带有用户二次确认的删除逻辑。
- **Data Revalidation**: 掌握了 `revalidatePath("/")` 的妙用，实现了“后端修改->前端自动同步”的数据闭环。

### 3. 排错与避坑指南
- **Hydration Warning**: 解决了由于浏览器扩展（如有道词典）导致的 HTML 结构冲突报错。
- **Failed to Fetch**: 理解了 Server Action 在热重载或网络波动时的报错机理。
- **Service Worker 404**: 识别了来自浏览器的“幽灵请求”，学会了清理 Service Worker 缓存。

## 技术栈 (已集成)

- **框架**: Next.js 16 (App Router + Turbopack)
- **UI & 样式**: Tailwind CSS + Shadcn/UI (Dialog, Button, Input, Card)
- **图标**: Lucide Icons
- **ORM**: Prisma 7 (Driver Adapter 适配模式)
- **数据库**: MySQL
- **核心逻辑**: Server Actions (取代传统 Controller 模式)
