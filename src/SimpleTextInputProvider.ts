import * as vscode from 'vscode';

/**
 * 简化版文本输入WebView Provider
 * 用于测试基本的WebView功能
 */
export class SimpleTextInputProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'textInputView';
    
    constructor(private readonly _extensionUri: vscode.Uri) { }

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        console.log('🎯 SimpleTextInputProvider - resolveWebviewView被调用');
        
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        // 简单的HTML内容
        webviewView.webview.html = this.getWebviewContent();

        // 处理来自WebView的消息
        webviewView.webview.onDidReceiveMessage(
            message => {
                console.log('📨 收到WebView消息:', message);
                switch (message.type) {
                    case 'insertText':
                        this.insertText(message.text);
                        break;
                }
            }
        );
    }

    private insertText(text: string) {
        console.log('📝 尝试插入文本:', text);
        const editor = vscode.window.activeTextEditor;
        
        if (!editor) {
            vscode.window.showErrorMessage('请先打开一个文件！');
            return;
        }

        editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, text);
        });
        
        vscode.window.showInformationMessage(`✅ 已插入: ${text}`);
    }

    private getWebviewContent(): string {
        return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>简单文本输入器222</title>
    <style>
        body {
            font-family: var(--vscode-font-family);
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
            padding: 20px;
        }
        
        .container {
            max-width: 100%;
        }
        
        h2 {
            color: var(--vscode-editor-foreground);
            margin-bottom: 20px;
        }
        
        textarea {
            width: 100%;
            height: 100px;
            padding: 10px;
            border: 1px solid var(--vscode-input-border);
            background-color: var(--vscode-input-background);
            color: var(--vscode-input-foreground);
            border-radius: 3px;
            font-family: inherit;
            resize: vertical;
            margin-bottom: 10px;
        }
        
        button {
            background-color: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 8px 16px;
            border-radius: 3px;
            cursor: pointer;
            font-family: inherit;
            margin-right: 8px;
        }
        
        button:hover {
            background-color: var(--vscode-button-hoverBackground);
        }
        
        .test-buttons {
            margin-top: 15px;
        }
        
        .test-button {
            display: block;
            margin-bottom: 5px;
            background-color: var(--vscode-button-secondaryBackground);
            color: var(--vscode-button-secondaryForeground);
        }
        
        .test-button:hover {
            background-color: var(--vscode-button-secondaryHoverBackground);
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>🧪 简单文本输入器测试111</h2>
        
        <textarea id="textInput" placeholder="在这里输入要插入的文本...">Hello, VSCode Extension!</textarea>
        
        <div>
            <button onclick="insertText()">插入文本</button>
            <button onclick="clearText()">清空</button>
        </div>
        
        <div class="test-buttons">
            <h3>快速测试</h3>
            <button class="test-button" onclick="insertQuickText('// TODO: 测试注释')">插入TODO</button>
            <button class="test-button" onclick="insertQuickText('console.log(\\'测试日志\\');')">插入日志</button>
            <button class="test-button" onclick="testMessage()">测试消息</button>
        </div>
    </div>

    <script>
        const vscode = acquireVsCodeApi();
        
        function insertText() {
            const text = document.getElementById('textInput').value;
            console.log('发送插入消息:', text);
            vscode.postMessage({
                type: 'insertText',
                text: text
            });
        }
        
        function clearText() {
            document.getElementById('textInput').value = '';
        }
        
        function insertQuickText(text) {
            console.log('快速插入:', text);
            vscode.postMessage({
                type: 'insertText',
                text: text
            });
        }
        
        function testMessage() {
            console.log('发送测试消息');
            vscode.postMessage({
                type: 'test',
                message: 'WebView通信测试成功！'
            });
        }
        
        // 页面加载完成
        console.log('🎉 WebView页面已加载');
    </script>
</body>
</html>`;
    }
}
