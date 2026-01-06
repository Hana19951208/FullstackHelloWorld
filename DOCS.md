# 项目结构与核心代码说明 (全栈版)

你好！作为一个从 Java 后端转到现代全栈开发的工程师，理解这些前端/全栈文件的作用非常重要。这个项目是基于 **Next.js** 构建的，它与 Java 的 Spring Boot 有些类似，提供了全栈开发的能力。

## 1. 项目基础配置文件

### `package.json`
- **作用**：项目的“清单文件”，类似于 Java 中的 `pom.xml` (Maven) 或 `build.gradle` (Gradle)。
- **核心部分**：
    - `scripts`: 定义了运行项目的命令。例如 `pnpm dev` 启动开发服务器。
    - `dependencies`: 运行时需要的库（如 `next`, `react`, `prisma`）。
    - `devDependencies`: 仅在开发环境使用的库（如 `typescript`, `tailwindcss`）。

### `tsconfig.json`
- **作用**：TypeScript 的配置文件。TypeScript 是带类型的 JavaScript，类似于 Java。

### `prisma.config.ts` (Prisma 7 新增)
- **作用**：Prisma ORM 的全局配置文件，用于指定数据库连接和 Schema 路径。

---

## 2. 源代码目录 (`src/`)

### `src/app/layout.tsx` (根布局)
- **作用**：所有页面的“外壳”。定义了公共的 HTML 结构。

### `src/app/page.tsx` (首页 - Server Component)
- **作用**：应用的入口页面。在 Next.js 中，它默认是一个 **Server Component**。
- **Java 类比**：类似于 Controller 直接返回一个渲染好的 HTML 页面（Thymeleaf/JSP 模式），但前端框架自动处理了组件化。
- **关键细节**：直接调用 `getUsers()` 这个异步函数，数据在服务器端抓取，SSR 到客户端。

### `src/app/actions.ts` (Server Actions)
- **作用**：包含所有的后端交互逻辑。带有 `"use server"` 指令。
- **Java 类比**：类似于 Spring 中的 `@Controller` 方法。只需定义一个异步函数，Next.js 会自动将其包装成一个加密的 RPC/POST 请求。
- **核心方法**：
    - `createUser`: 处理表单提交，直接调用 Prisma 写入数据库。
    - `deleteUser`: 通过 ID 删除数据。
    - `updateUser`: 更新已有用户信息。
    - `revalidatePath("/")`: **关键方法**。强制 Next.js 刷新缓存，使页面立即显示最新数据（类似 Java 中的刷新页面或重定向）。

### `src/lib/prisma.ts` (数据库代理)
- **作用**：初始化 Prisma Client。
- **关键细节**：在 Next.js 16/7.x 中，为了兼容各种环境并解决 MySQL 连接报错，我们使用了 `PrismaMariaDb` 适配器。它负责数据库连接池的管理。

### `src/components/UserItem.tsx` (Client Component)
- **作用**：处理单个用户行的交互（如删除时的二次确认、打开编辑弹窗）。
- **关键点**：顶部带有 `"use client"`，因为它包含状态（`useState`）和浏览器 API（`confirm`）。

---

## 3. 全链路数据流转 (Data Flow)

针对你的 CRUD 操作，每一步的流转如下：

### A. 页面初始化渲染 (Read)
1. **浏览器** 发起 `GET /` 请求。
2. **Next.js 服务器** 拦截请求并评估 `src/app/page.tsx`。
3. 服务器执行 `getUsers()`。此函数运行在 Node.js 环境，通过 **Prisma** 直接连接 **MySQL** 执行 SQL。
4. 数据库返回用户列表。
5. 服务器将用户数据注入 HTML 模板，生成完整的 HTML 并发送给浏览器。
6. **结果**：用户瞬间看到已有的用户列表，SEO 极佳。

### B. 添加/更新用户 (Create/Update)
1. **浏览器** 用户填写表单并点击提交。
2. `form` 的 `action` 触发。如果是 `createUser` (Server Action)，浏览器会发送一个 `POST` 请求，Body 是加密好的。
3. **Next.js 服务器** 收到请求，解密并定位到 `actions.ts` 里的函数。
4. 函数执行 `prisma.user.create()` 或 `prisma.user.update()`。SQL 直接在后端执行。
5. 执行 `revalidatePath("/")`。这告诉 Next.js：“首页的数据旧了，请根据新的数据库状态重新生成”。
6. **局部更新**：服务器会返回一个描述 UI 变化的流，浏览器无刷新地更新页面上的列表。

### C. 删除用户 (Delete)
1. **浏览器** 用户点击“删除”图标。
2. `UserItem.tsx` (客户端组件) 触发 `handleDelete`。
3. 弹出原生 `confirm` 确认为真后，调用 `deleteUser(id)`。这是一个跨越 C/S 边界的调用。
4. **服务器端** 执行 Prisma 删除 SQL。
5. 服务器触发数据重校验，前端列表相应减少一条项。

---

## 4. 后端工程师避坑指南
1. **Server vs Client**: 在 Next.js 中，尽量保持 logic 为 Server Component。只有当需要按钮点击、输入监听等浏览器事件时，才拆分出 Client Component。
2. **连接池**: 不要直接在 `actions.ts` 里 `new PrismaClient()`。必须使用单例模式（见 `src/lib/prisma.ts`），否则每次 Server Action 都会创建一个连接，很快会连爆 MySQL。
3. **类型安全**: `UserItem` 接收的 `user` 对象是从 Prisma 生成的类型派生出来的，这保证了你不会访问到不存在的字段（类似 Java 里的 POJO/DTO）。
