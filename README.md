# 📝 VSCode 文本输入器扩展

> 一个功能强大的VSCode扩展，在Activity Bar中提供文本输入面板，支持快速插入文本到当前编辑器中。

## ✨ 功能特性

### 🎯 核心功能
- **Activity Bar集成**: 在VSCode的Activity Bar中添加专属图标
- **Primary Sidebar面板**: 点击图标打开自定义侧边栏面板
- **文本输入界面**: 提供友好的输入界面，支持多行文本输入
- **即时插入**: 一键将输入的文本插入到当前编辑器的光标位置
- **常用示例**: 内置常用代码片段和模板

### 🚀 扩展功能
- **快速插入**: 通过命令面板快速插入文本（无需打开面板）
- **代码模板**: 预定义的代码模板，支持快速插入常用代码结构
- **键盘快捷键**: 支持 `Ctrl+Enter` (Windows/Linux) 或 `Cmd+Enter` (macOS) 快速插入
- **智能焦点**: 自动将焦点返回到编辑器

## 📦 安装方法

### 方法一：从源码安装
1. 克隆或下载项目到本地
2. 在项目根目录运行：
   ```bash
   pnpm install
   pnpm run compile
   ```
3. 按 `F5` 启动扩展开发主机
4. 在新窗口中测试扩展功能

### 方法二：打包安装
1. 安装 `vsce` 工具：
   ```bash
   npm install -g vsce
   ```
2. 在项目根目录打包：
   ```bash
   vsce package
   ```
3. 安装生成的 `.vsix` 文件

## 🎮 使用指南

### 1. 基本使用流程

1. **打开扩展面板**
   - 点击Activity Bar中的 📝 图标
   - 或使用命令面板：`Ctrl+Shift+P` -> "打开文本输入面板"

2. **输入文本**
   - 在文本框中输入要插入的内容
   - 支持多行文本输入
   - 可以使用预定义的示例

3. **插入到文件**
   - 确保有打开的文件和光标位置
   - 点击"插入到文件"按钮
   - 或使用快捷键 `Ctrl+Enter` (Windows/Linux) 或 `Cmd+Enter` (macOS)

### 2. 常用示例使用

扩展内置了多个常用代码片段，点击即可快速加载：

- **TODO注释**: `// TODO: 添加功能实现`
- **控制台日志**: `console.log('Debug info:', );`
- **JSDoc注释**: 完整的函数文档注释模板
- **异常处理**: `try-catch` 代码块
- **事件处理函数**: 常用的事件处理器模板
- **React导入**: React相关的导入语句
- **默认导出**: 模块导出语句

### 3. 高级功能

#### 快速插入命令
- 命令面板 -> "快速插入文本"
- 直接通过对话框输入文本，无需打开面板

#### 代码模板功能
- 命令面板 -> "插入代码模板"
- 选择预定义的代码模板快速插入：
  - 🔧 TODO注释
  - 📝 console.log
  - 📋 JSDoc注释
  - 🛡️ try-catch异常处理
  - ⚛️ React组件模板

## 🔧 开发指南

### 项目结构
```
bar-sidebar-demo/
├── src/
│   ├── extension.ts          # 扩展主入口文件
│   ├── TextInputProvider.ts  # WebView Provider实现
│   └── test/
│       └── extension.test.ts # 测试文件
├── package.json              # 扩展配置和依赖
├── tsconfig.json            # TypeScript配置
├── esbuild.js               # 构建配置
└── README.md                # 说明文档
```

### 核心组件说明

#### 1. extension.ts - 主入口文件
```typescript
/**
 * 主要职责：
 * 1. 注册扩展的所有命令和功能
 * 2. 创建和注册WebView Provider
 * 3. 处理扩展的生命周期
 * 4. 提供多种文本插入方式
 */
```

#### 2. TextInputProvider.ts - WebView提供者
```typescript
/**
 * 主要职责：
 * 1. 创建和管理WebView界面
 * 2. 处理用户界面交互
 * 3. 实现文本插入逻辑
 * 4. 管理WebView与扩展的消息通信
 */
```

### 扩展架构图

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Activity Bar  │───▶│  Primary Sidebar │───▶│   Text Editor   │
│   (Edit Icon)   │    │   (WebView UI)   │    │  (Insert Text)  │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│    Commands     │    │    WebView       │    │   VSCode API    │
│   Registration  │    │   Provider       │    │   Integration   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### 自定义开发

#### 添加新的代码模板
在 `extension.ts` 的 `insertTemplateCommand` 中添加新模板：

```typescript
const templates = [
    // ... 现有模板
    {
        label: '🆕 您的模板名称',
        description: '模板描述',
        detail: '预览内容',
        insertText: '实际插入的代码'
    }
];
```

#### 修改WebView界面
在 `TextInputProvider.ts` 的 `_getHtmlForWebview` 方法中修改HTML结构和样式。

#### 添加新命令
1. 在 `package.json` 的 `contributes.commands` 中声明命令
2. 在 `extension.ts` 中实现命令逻辑
3. 将命令添加到 `context.subscriptions` 中

## 🎯 使用场景示例

### 场景1：快速添加TODO注释
1. 点击Activity Bar中的文本输入器图标
2. 点击"TODO注释"示例
3. 修改注释内容
4. 点击"插入到文件"

### 场景2：插入调试日志
1. 使用命令面板调用"快速插入文本"
2. 输入：`console.log('调试信息:', variable);`
3. 确认插入

### 场景3：创建React组件模板
1. 使用命令面板调用"插入代码模板"
2. 选择"React组件"模板
3. 自动插入组件模板代码

### 场景4：批量插入样板代码
1. 打开文本输入面板
2. 输入多行代码模板
3. 在不同文件中重复使用

## 🛠️ 开发环境配置

### 系统要求
- Node.js 16.x 或更高版本
- VSCode 1.103.0 或更高版本
- pnpm 包管理器

### 开发流程
1. **安装依赖**:
   ```bash
   pnpm install
   ```

2. **开发调试**:
   ```bash
   pnpm run watch
   ```
   然后按 `F5` 启动调试

3. **代码检查**:
   ```bash
   pnpm run lint
   ```

4. **类型检查**:
   ```bash
   pnpm run check-types
   ```

5. **构建生产版本**:
   ```bash
   pnpm run package
   ```

## 🔍 故障排除

### 常见问题

#### 1. 扩展无法激活
- 检查VSCode版本是否满足要求
- 查看输出面板中的错误信息
- 确保所有依赖已正确安装

#### 2. 无法插入文本
- 确保有打开的文件
- 检查光标是否在可编辑的文本编辑器中
- 查看是否有错误提示

#### 3. WebView显示异常
- 检查浏览器控制台错误（开发者工具）
- 确认HTML和CSS语法正确
- 检查WebView权限配置

#### 4. 命令无法执行
- 确认命令已在package.json中正确声明
- 检查命令ID拼写是否正确
- 查看扩展是否已激活

### 调试技巧

1. **启用开发者工具**:
   - 右键点击WebView区域
   - 选择"检查元素"

2. **查看扩展日志**:
   - 打开输出面板
   - 选择"扩展主机"

3. **断点调试**:
   - 在代码中设置断点
   - 使用VSCode调试功能

## 📝 更新日志

### 版本 0.0.1 (当前版本)
- ✨ 初始版本发布
- 🎯 实现基本的文本输入和插入功能
- 🎨 提供美观的WebView界面
- 📋 内置常用代码片段和模板
- ⌨️ 支持键盘快捷键操作
- 🔧 提供多种文本插入方式

## 🤝 贡献指南

欢迎贡献代码和建议！

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。

## 🙏 致谢

感谢以下资源和工具：
- [VSCode Extension API](https://code.visualstudio.com/api)
- [TypeScript](https://www.typescriptlang.org/)
- [esbuild](https://esbuild.github.io/)

---

**享受编码！** 🚀

如果这个扩展对您有帮助，请给个⭐星标支持！