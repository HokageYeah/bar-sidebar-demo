# 📚 使用示例和最佳实践

本文档提供了文本输入器扩展的详细使用示例，帮助您快速掌握各种功能。

## 🎯 基础使用示例

### 示例1: 添加TODO注释

**使用场景**: 在代码中快速标记待完成的任务

**操作步骤**:
1. 将光标定位到需要添加TODO的位置
2. 点击Activity Bar中的📝图标打开文本输入器
3. 点击"TODO注释"示例
4. 修改注释内容，例如：`// TODO: 实现用户认证功能`
5. 点击"插入到文件"按钮

**效果**:
```javascript
function loginUser(username, password) {
    // TODO: 实现用户认证功能
    return null;
}
```

### 示例2: 快速添加调试日志

**使用场景**: 在开发过程中快速添加调试输出

**操作步骤**:
1. 定位到需要调试的代码位置
2. 使用命令面板（Ctrl+Shift+P）
3. 输入"快速插入文本"
4. 在弹出框中输入：`console.log('调试点:', );`
5. 按Enter确认

**效果**:
```javascript
function calculateTotal(items) {
    console.log('调试点:', items);
    return items.reduce((sum, item) => sum + item.price, 0);
}
```

## 🔧 高级使用示例

### 示例3: 使用代码模板创建React组件

**使用场景**: 快速创建React函数组件的基础结构

**操作步骤**:
1. 在新文件或合适位置放置光标
2. 使用命令面板调用"插入代码模板"
3. 选择"⚛️ React组件"模板
4. 修改组件名称

**效果**:
```jsx
const ComponentName = () => {
    return (
        <div>
            {/* 组件内容 */}
        </div>
    );
};
```

### 示例4: 批量插入异常处理

**使用场景**: 为多个函数快速添加异常处理逻辑

**操作步骤**:
1. 打开文本输入器面板
2. 点击"异常处理"示例
3. 根据需要修改catch块内容
4. 在不同函数中重复使用

**效果**:
```javascript
async function fetchUserData(userId) {
    try {
        // 代码逻辑
        const response = await api.getUser(userId);
        return response.data;
    } catch (error) {
        console.error('Error:', error);
        throw new Error('获取用户数据失败');
    }
}
```

## 📝 实际工作流程示例

### 工作流程1: API开发

假设您正在开发一个用户管理API：

```javascript
// 1. 首先使用JSDoc模板添加函数文档
/**
 * 创建新用户
 * @param {Object} userData 用户数据
 * @param {string} userData.username 用户名
 * @param {string} userData.email 邮箱
 * @returns {Promise<Object>} 创建的用户对象
 */
async function createUser(userData) {
    // 2. 添加参数验证TODO
    // TODO: 添加参数验证逻辑
    
    try {
        // 3. 添加调试日志
        console.log('创建用户请求:', userData);
        
        // 4. 实现核心逻辑
        const user = await UserModel.create(userData);
        
        // 5. 返回结果
        return user;
    } catch (error) {
        console.error('Error:', error);
        throw new Error('创建用户失败');
    }
}
```

### 工作流程2: 前端组件开发

开发一个用户列表组件：

```jsx
import React from 'react';

const UserList = () => {
    // TODO: 添加状态管理
    
    const handleClick = () => {
        // 点击事件处理
        console.log('用户列表项被点击');
    };

    try {
        return (
            <div>
                {/* 用户列表内容 */}
                <h2>用户列表</h2>
                {/* TODO: 渲染用户数据 */}
            </div>
        );
    } catch (error) {
        console.error('Error:', error);
        return <div>加载失败</div>;
    }
};

export default UserList;
```

## 🎨 自定义模板示例

您可以通过修改代码来添加自己的常用模板：

### 添加Vue组件模板

在`extension.ts`中添加：

```typescript
{
    label: '🌟 Vue组件',
    description: '插入Vue3组件模板',
    detail: '<template><div></div></template>',
    insertText: `<template>
  <div class="component-name">
    <!-- 组件内容 -->
  </div>
</template>

<script setup>
// 组件逻辑
</script>

<style scoped>
.component-name {
  /* 样式 */
}
</style>`
}
```

### 添加Express路由模板

```typescript
{
    label: '🚀 Express路由',
    description: '插入Express路由处理器',
    detail: 'app.get("/path", async (req, res) => {})',
    insertText: `app.get('/path', async (req, res) => {
    try {
        // 路由逻辑
        res.json({ success: true });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: '服务器错误' });
    }
});`
}
```

## 🔍 高效使用技巧

### 技巧1: 键盘快捷键组合

- `Ctrl+Shift+P` → "快速插入文本" → 输入常用代码
- 在面板中输入内容后，使用 `Ctrl+Enter` 快速插入
- 使用Tab键在面板元素间快速切换

### 技巧2: 工作区模板管理

为不同项目创建专用的代码片段集合：

1. **前端项目**:
   - React组件模板
   - CSS样式模板  
   - API调用模板

2. **后端项目**:
   - 数据库查询模板
   - API路由模板
   - 中间件模板

3. **通用模板**:
   - 错误处理
   - 日志记录
   - 文档注释

### 技巧3: 团队协作

与团队分享常用模板：

1. 统一的代码注释格式
2. 标准的错误处理模式
3. 一致的日志记录方式

## 🚀 进阶应用场景

### 场景1: 代码审查

在代码审查过程中快速添加审查意见：

```javascript
// REVIEW: 建议添加输入验证
// FIXME: 存在潜在的内存泄漏问题
// OPTIMIZE: 此处可以优化性能
```

### 场景2: 测试驱动开发

快速创建测试用例结构：

```javascript
describe('用户管理', () => {
    test('应该能够创建新用户', () => {
        // TODO: 实现测试逻辑
    });
    
    test('应该能够删除用户', () => {
        // TODO: 实现测试逻辑
    });
});
```

### 场景3: 文档编写

快速插入文档模板：

```markdown
## 功能说明

### 参数
- `param1`: 参数说明
- `param2`: 参数说明

### 返回值
返回值说明

### 示例
```javascript
// 使用示例
const result = functionName(param1, param2);
```
```

## 💡 最佳实践建议

1. **保持模板简洁**: 创建可复用的小型代码块
2. **定期更新**: 根据项目需求更新常用模板
3. **团队标准**: 与团队成员共享统一的代码模板
4. **合理分类**: 按功能或技术栈分类管理模板
5. **添加注释**: 在模板中包含必要的说明注释

## 🎓 学习资源

- [VSCode扩展开发指南](https://code.visualstudio.com/api)
- [WebView API文档](https://code.visualstudio.com/api/extension-guides/webview)
- [TypeScript官方文档](https://www.typescriptlang.org/docs/)

---

**提示**: 如果您有其他使用场景或建议，欢迎提交Issue或Pull Request！
