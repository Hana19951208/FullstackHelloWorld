# 项目结构与核心代码说明

你好！作为一个从 Java 后端转到现代全栈开发的工程师，理解这些前端/全栈文件的作用非常重要。这个项目是基于 **Next.js** 构建的，它与 Java 的 Spring Boot 有些类似，提供了全栈开发的能力。

## 1. 项目基础配置文件

### `package.json`
- **作用**：项目的“清单文件”，类似于 Java 中的 `pom.xml` (Maven) 或 `build.gradle` (Gradle)。
- **核心部分**：
    - `scripts`: 定义了运行项目的命令。例如 `pnpm dev` 启动开发服务器。
    - `dependencies`: 运行时需要的库（如 `next`, `react`）。
    - `devDependencies`: 仅在开发环境使用的库（如 `typescript`, `tailwindcss`）。

### `tsconfig.json`
- **作用**：TypeScript 的配置文件。TypeScript 是带类型的 JavaScript，类似于 Java。
- **核心方法/配置**：
    - `paths`: 配置路径别名（如 `@/*` 对应 `src/*`），方便在代码中引用。

### `next.config.ts`
- **作用**：Next.js 的特定配置，比如自定义构建过程、环境变量等。

### `eslint.config.mjs`
- **作用**：代码风格和质量检查工具（Linting），类似于 Checkstyle 或 SonarLint。

---

## 2. 源代码目录 (`src/`)

### `src/app/layout.tsx` (根布局)
- **作用**：这是所有页面的“外壳”或“模板”。它定义了所有页面共有的 HTML 结构（如 `<html>`, `<body>`）。
- **核心方法解释**：
    - `RootLayout`: 接收一个 `children` 参数，这个 `children` 就是具体页面的内容（即 `page.tsx`）。
    - `metadata`: 这是一个对象，用于定义网页的标题（title）、描述（description）等 SEO 信息。
    - 字体加载 (`Geist`, `Geist_Mono`): 类似于在 Java 应用中加载静态资源。

### `src/app/page.tsx` (首页)
- **作用**：这是用户访问根路径 (`/`) 时看到的具体内容。
- **核心方法解释**：
    - `Home()`: 这是默认导出的 React 组件，它返回一段 JSX（类似 HTML 的语法），Next.js 会将其渲染为网页。

### `src/app/globals.css` (全局样式)
- **作用**：整个应用的 CSS 样式。使用了 **Tailwind CSS**，这是一种通过类名（Class Name）来写样式的方式。
- **关键点**：
    - `@theme`: 定义了颜色（背景、文字）和字体变量。
    - `:root`: 设置了默认的 CSS 变量。

---

## 3. 静态资源 (`public/`)
- **作用**：存放图片、字体、图标等静态文件。放入此文件夹的文件可以直接通过根路径访问（如 `/vercel.svg`）。

---

## 4. 后续计划引入的文件 (待实现)

按照你的需求，后续我们会引入：
- **`prisma/schema.prisma`**: 数据库建模文件，类似于 Java 中的 JPA/Hibernate Entity 定义。
- **Server Actions**: 用于处理表单提交和数据库交互的方法，类似于 Spring MVC 的 `@PostMapping` 控制器方法。
- **Shadcn/UI**: 基于 Tailwind 的高质量 UI 组件。

---

接下来，我将按照你的要求将 `page.tsx` 和 `layout.tsx` 精简到最简模式。
