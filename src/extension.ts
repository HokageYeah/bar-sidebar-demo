/**
 * VSCode扩展主入口文件
 * 
 * 该扩展的主要功能：
 * 1. 在Activity Bar中添加一个文本输入器图标
 * 2. 点击图标可以打开Primary Sidebar
 * 3. 在Sidebar中提供一个输入界面，可以输入文本并插入到当前文件中
 * 
 * 适用场景：
 * - 快速插入常用代码片段
 * - 添加TODO注释
 * - 插入样板代码
 * - 任何需要快速插入文本的场景
 */

// 导入VSCode API模块
import * as vscode from 'vscode';
// 导入我们创建的文本输入Provider
import { TextInputProvider } from './TextInputProvider';

/**
 * 扩展激活函数
 * 当扩展被激活时调用（第一次执行命令时）
 * 
 * @param context 扩展上下文，包含扩展的生命周期管理信息
 */
export function activate(context: vscode.ExtensionContext) {
	// 输出扩展激活信息到控制台
	console.log('🚀 文本输入器扩展已激活！');

	// 1. 注册Hello World命令（保留原有功能作为示例）
	const helloWorldCommand = vscode.commands.registerCommand('bar-sidebar-demo.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from 文本输入器扩展!');
	});

	// 2. 创建文本输入WebView Provider实例
	const textInputProvider = new TextInputProvider(context.extensionUri);

	// 3. 注册WebView Provider到VSCode
	// 这将创建Primary Sidebar中的自定义视图
	console.log('🔧 注册WebView Provider，viewType:', TextInputProvider.viewType);
	const webviewProviderDisposable = vscode.window.registerWebviewViewProvider(
		TextInputProvider.viewType, 
		textInputProvider
	);
	console.log('✅ WebView Provider注册完成');

	// 4. 注册打开侧边栏的命令
	const openSidebarCommand = vscode.commands.registerCommand('bar-sidebar-demo.openSidebar', () => {
		// 显示文本输入器侧边栏
		vscode.commands.executeCommand('workbench.view.extension.textInputSidebar');
		vscode.window.showInformationMessage('文本输入器面板已打开！');
	});

	// 5. 注册快速插入命令（可以通过命令面板调用）
	const quickInsertCommand = vscode.commands.registerCommand('bar-sidebar-demo.quickInsert', async () => {
		// 显示输入框，让用户快速输入文本
		const text = await vscode.window.showInputBox({
			prompt: '请输入要插入的文本',
			placeHolder: '输入文本...',
			title: '快速文本插入'
		});

		if (text) {
			// 获取当前活跃的编辑器
			const editor = vscode.window.activeTextEditor;
			
			if (!editor) {
				vscode.window.showErrorMessage('请先打开一个文件！');
				return;
			}

			// 在光标位置插入文本
			const position = editor.selection.active;
			await editor.edit(editBuilder => {
				editBuilder.insert(position, text);
			});

			vscode.window.showInformationMessage(`已插入文本: "${text}"`);
		}
	});

	// 6. 注册插入代码模板的命令
	const insertTemplateCommand = vscode.commands.registerCommand('bar-sidebar-demo.insertTemplate', async () => {
		// 预定义的代码模板
		const templates = [
			{
				label: '🔧 TODO注释',
				description: '插入TODO注释',
				detail: '// TODO: 添加功能实现',
				insertText: '// TODO: '
			},
			{
				label: '📝 console.log',
				description: '插入控制台日志',
				detail: 'console.log();',
				insertText: 'console.log();'
			},
			{
				label: '📋 JSDoc注释',
				description: '插入函数文档注释',
				detail: '/**\n * 函数说明\n * @param {type} param 参数说明\n * @returns {type} 返回值说明\n */',
				insertText: '/**\n * 函数说明\n * @param {type} param 参数说明\n * @returns {type} 返回值说明\n */'
			},
			{
				label: '🛡️ try-catch',
				description: '插入异常处理代码',
				detail: 'try { } catch (error) { }',
				insertText: 'try {\n\t// 代码逻辑\n} catch (error) {\n\tconsole.error(\'Error:\', error);\n}'
			},
			{
				label: '⚛️ React组件',
				description: '插入React函数组件模板',
				detail: 'const Component = () => { return (<div></div>); };',
				insertText: 'const ComponentName = () => {\n\treturn (\n\t\t<div>\n\t\t\t{/* 组件内容 */}\n\t\t</div>\n\t);\n};'
			}
		];

		// 显示模板选择列表
		const selectedTemplate = await vscode.window.showQuickPick(templates, {
			placeHolder: '选择要插入的代码模板',
			title: '代码模板选择器'
		});

		if (selectedTemplate) {
			const editor = vscode.window.activeTextEditor;
			
			if (!editor) {
				vscode.window.showErrorMessage('请先打开一个文件！');
				return;
			}

			// 在光标位置插入选中的模板
			const position = editor.selection.active;
			await editor.edit(editBuilder => {
				editBuilder.insert(position, selectedTemplate.insertText);
			});

			vscode.window.showInformationMessage(`已插入模板: ${selectedTemplate.label}`);
		}
	});

	// 7. 将所有的disposables添加到context.subscriptions中
	// 这确保在扩展被禁用时能够正确清理资源
	context.subscriptions.push(
		helloWorldCommand,
		webviewProviderDisposable,
		openSidebarCommand,
		quickInsertCommand,
		insertTemplateCommand
	);

	// 8. 显示欢迎消息
	vscode.window.showInformationMessage(
		'🎉 文本输入器扩展已成功加载！点击Activity Bar中的编辑图标开始使用。',
		'打开面板'
	).then(selection => {
		if (selection === '打开面板') {
			vscode.commands.executeCommand('bar-sidebar-demo.openSidebar');
		}
	});
}

// This method is called when your extension is deactivated
export function deactivate() {}
