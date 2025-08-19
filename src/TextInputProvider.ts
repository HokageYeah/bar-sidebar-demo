import * as vscode from 'vscode';

/**
 * 文本输入WebView Provider类
 * 负责创建和管理Primary Sidebar中的自定义页面
 * 
 * 主要功能：
 * 1. 创建WebView页面
 * 2. 处理用户输入
 * 3. 将输入的文字写入当前打开的文件
 */
export class TextInputProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'textInputView';
    
    private _view?: vscode.WebviewView;

    constructor(
        private readonly _extensionUri: vscode.Uri,
    ) { }

    /**
     * 当WebView视图被创建时调用
     * @param webviewView WebView视图实例
     * @param context WebView视图上下文
     * @param token 取消令牌
     */
    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        console.log('🎯 resolveWebviewView被调用');
        this._view = webviewView;

        // 配置WebView选项
        webviewView.webview.options = {
            // 允许在WebView中运行脚本
            enableScripts: true,
            // 限制本地资源的访问范围
            localResourceRoots: [
                this._extensionUri
            ]
        };

        // 设置WebView的HTML内容
        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

        // 监听来自WebView的消息
        webviewView.webview.onDidReceiveMessage(
            message => {
                switch (message.type) {
                    case 'insertText':
                        this._insertTextToEditor(message.text);
                        break;
                    case 'showInfo':
                        vscode.window.showInformationMessage(message.text);
                        break;
                    case 'showError':
                        vscode.window.showErrorMessage(message.text);
                        break;
                }
            },
            undefined,
            []
        );
    }

    /**
     * 将文本插入到当前活跃的编辑器中
     * @param text 要插入的文本
     */
    private async _insertTextToEditor(text: string) {
        // 获取当前活跃的编辑器
        const editor = vscode.window.activeTextEditor;
        
        if (!editor) {
            vscode.window.showErrorMessage('请先打开一个文件！');
            return;
        }

        try {
            // 获取当前光标位置
            const position = editor.selection.active;
            
            // 在光标位置插入文本
            await editor.edit(editBuilder => {
                editBuilder.insert(position, text);
            });
            
            // 显示成功消息
            vscode.window.showInformationMessage(`成功插入文本: "${text}"`);
            
            // 将焦点移回编辑器
            vscode.window.showTextDocument(editor.document);
            
        } catch (error) {
            vscode.window.showErrorMessage(`插入文本失败: ${error}`);
        }
    }

    /**
     * 生成WebView的HTML内容
     * @param webview WebView实例
     * @returns HTML字符串
     */
    private _getHtmlForWebview(webview: vscode.Webview) {
        return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>文本输入器</title>
    <style>
        * {
            box-sizing: border-box;
        }
        
        body {
            font-family: var(--vscode-font-family);
            font-size: var(--vscode-font-size);
            font-weight: var(--vscode-font-weight);
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
            padding: 20px;
            margin: 0;
        }
        
        .container {
            max-width: 100%;
        }
        
        .title {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 20px;
            color: var(--vscode-editor-foreground);
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: var(--vscode-editor-foreground);
        }
        
        textarea, input[type="text"] {
            width: 100%;
            padding: 8px;
            border: 1px solid var(--vscode-input-border);
            background-color: var(--vscode-input-background);
            color: var(--vscode-input-foreground);
            border-radius: 3px;
            font-family: inherit;
            font-size: inherit;
            resize: vertical;
        }
        
        textarea:focus, input[type="text"]:focus {
            outline: none;
            border-color: var(--vscode-focusBorder);
        }
        
        button {
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 8px 16px;
            border-radius: 3px;
            cursor: pointer;
            font-family: inherit;
            font-size: inherit;
            margin-right: 8px;
            margin-bottom: 8px;
        }
        
        button:hover {
            background-color: var(--vscode-button-hoverBackground);
        }
        
        button:active {
            background-color: var(--vscode-button-background);
        }
        
        button.secondary {
            background-color: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
        }
        
        button.secondary:hover {
            background-color: var(--vscode-button-secondaryHoverBackground);
        }
        
        .examples {
            margin-top: 20px;
            padding: 15px;
            background-color: var(--vscode-textBlockQuote-background);
            border-left: 4px solid var(--vscode-textBlockQuote-border);
            border-radius: 3px;
        }
        
        .examples h3 {
            margin-top: 0;
            margin-bottom: 10px;
            color: var(--vscode-editor-foreground);
        }
        
        .example-item {
            margin-bottom: 8px;
            padding: 5px 8px;
            background-color: var(--vscode-editor-background);
            border-radius: 3px;
            cursor: pointer;
            border: 1px solid transparent;
        }
        
        .example-item:hover {
            background-color: var(--vscode-list-hoverBackground);
            border-color: var(--vscode-list-hoverBackground);
        }
        
        .status {
            margin-top: 10px;
            padding: 8px;
            border-radius: 3px;
            font-size: 14px;
        }
        
        .status.success {
            background-color: var(--vscode-inputValidation-successBackground);
            border: 1px solid var(--vscode-inputValidation-successBorder);
        }
        
        .status.error {
            background-color: var(--vscode-inputValidation-errorBackground);
            border: 1px solid var(--vscode-inputValidation-errorBorder);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="title">📝 文本输入器</div>
        
        <div class="form-group">
            <label for="textInput">输入要插入的文本：</label>
            <textarea id="textInput" rows="4" placeholder="在这里输入您想要插入到文件中的文本..."></textarea>
        </div>
        
        <div class="form-group">
            <button id="insertBtn">插入到文件</button>
            <button id="clearBtn" class="secondary">清空</button>
        </div>
        
        <div id="status" class="status" style="display: none;"></div>
        
        <div class="examples">
            <h3>📋 常用示例</h3>
            <div class="example-item" data-text="// TODO: 添加功能实现">TODO注释</div>
            <div class="example-item" data-text="console.log('Debug info:', );">控制台日志</div>
            <div class="example-item" data-text="/**
 * 函数说明
 * @param {string} param 参数说明
 * @returns {string} 返回值说明
 */">JSDoc注释</div>
            <div class="example-item" data-text="try {
    // 代码逻辑
} catch (error) {
    console.error('Error:', error);
}">异常处理</div>
            <div class="example-item" data-text="const handleClick = () => {
    // 点击事件处理
};">事件处理函数</div>
            <div class="example-item" data-text="import React from 'react';">React导入</div>
            <div class="example-item" data-text="export default ;">默认导出</div>
        </div>
    </div>

    <script>
        // 获取VSCode API
        const vscode = acquireVsCodeApi();
        
        // 获取DOM元素
        const textInput = document.getElementById('textInput');
        const insertBtn = document.getElementById('insertBtn');
        const clearBtn = document.getElementById('clearBtn');
        const status = document.getElementById('status');
        const exampleItems = document.querySelectorAll('.example-item');
        
        /**
         * 显示状态消息
         * @param {string} message 消息内容
         * @param {string} type 消息类型 (success/error)
         */
        function showStatus(message, type = 'success') {
            status.textContent = message;
            status.className = 'status ' + type;
            status.style.display = 'block';
            
            // 3秒后自动隐藏
            setTimeout(() => {
                status.style.display = 'none';
            }, 3000);
        }
        
        // 插入按钮点击事件
        insertBtn.addEventListener('click', () => {
            const text = textInput.value.trim();
            
            if (!text) {
                showStatus('请输入要插入的文本！', 'error');
                return;
            }
            
            // 发送消息给扩展
            vscode.postMessage({
                type: 'insertText',
                text: text
            });
            
            showStatus('正在插入文本...', 'success');
        });
        
        // 清空按钮点击事件
        clearBtn.addEventListener('click', () => {
            textInput.value = '';
            textInput.focus();
            showStatus('已清空输入框', 'success');
        });
        
        // 示例项点击事件
        exampleItems.forEach(item => {
            item.addEventListener('click', () => {
                const exampleText = item.getAttribute('data-text');
                textInput.value = exampleText;
                textInput.focus();
                showStatus('已加载示例文本', 'success');
            });
        });
        
        // 键盘快捷键支持
        textInput.addEventListener('keydown', (e) => {
            // Ctrl+Enter 或 Cmd+Enter 快速插入
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                insertBtn.click();
            }
        });
        
        // 页面加载完成后焦点定位到输入框
        textInput.focus();
    </script>
</body>
</html>`;
    }
}
