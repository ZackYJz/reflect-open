import { APP_NAME, DEEP_LINK_SCHEME, type AppLocale } from '@reflect/core'

export interface CommandCopy {
  readonly title: string
  readonly keywords?: readonly string[]
}

export const ZH_APP_COMMANDS = {
  'graph.switch1': { title: '切换到笔记库 1', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch2': { title: '切换到笔记库 2', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch3': { title: '切换到笔记库 3', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch4': { title: '切换到笔记库 4', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch5': { title: '切换到笔记库 5', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch6': { title: '切换到笔记库 6', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch7': { title: '切换到笔记库 7', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch8': { title: '切换到笔记库 8', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'graph.switch9': { title: '切换到笔记库 9', keywords: ['笔记库', '工作区', '切换', '最近'] },
  'nav.today': { title: '前往今天', keywords: ['日志', '今天', '日记', '每日笔记'] },
  'nav.allNotes': { title: '全部笔记', keywords: ['笔记', '列表', '浏览', '笔记库'] },
  'nav.tasks': { title: '任务', keywords: ['待办', '任务', '清单', '复选框'] },
  'note.new': { title: '新建笔记', keywords: ['新建', '创建', '笔记'] },
  'note.openInNewWindow': { title: '在新窗口中打开笔记', keywords: ['窗口', '新窗口', '弹出'] },
  'note.find': { title: '在当前笔记中查找…', keywords: ['查找', '搜索', '页面'] },
  'note.findNext': { title: '查找下一个', keywords: ['查找', '下一个'] },
  'note.findPrevious': { title: '查找上一个', keywords: ['查找', '上一个'] },
  'chat.open': { title: 'AI 对话', keywords: ['ai', '对话', '助手', '提问'] },
  'chat.new': { title: '新建对话', keywords: ['ai', '对话', '新建'] },
  'history.back': { title: '后退', keywords: ['返回', '后退'] },
  'history.forward': { title: '前进', keywords: ['前进'] },
  'palette.open': { title: '搜索…', keywords: ['搜索', '查找', '打开', '命令'] },
  'note.togglePin': { title: '置顶或取消置顶笔记', keywords: ['置顶', '收藏', '侧边栏'] },
  'note.togglePrivate': { title: '设为或取消私密笔记', keywords: ['私密', '隐私', '锁定', 'ai'] },
  'note.publishGist': {
    title: '通过私密链接分享',
    keywords: ['gist', 'github', '分享', '私密链接'],
  },
  'note.attachFile': {
    title: '添加附件…',
    keywords: ['上传', '附件', '导入', 'pdf', '文档', '插入'],
  },
  'note.copyDeepLink': {
    title: '复制应用内链接',
    keywords: ['链接', '分享', '剪贴板', `${DEEP_LINK_SCHEME}://`],
  },
  'note.copyPath': { title: '复制笔记路径', keywords: ['文件', '路径', '剪贴板', '位置'] },
  'note.print': { title: '打印笔记…', keywords: ['打印', 'pdf', '导出'] },
  'note.random': { title: '随机打开笔记', keywords: ['随机', '漫游'] },
  'template.insert': { title: '插入模板…', keywords: ['模板', '片段'] },
  'template.new': { title: '新建模板', keywords: ['模板', '创建'] },
  'audioMemo.toggle': { title: '录制语音备忘', keywords: ['语音', '麦克风', '录音', '转写'] },
  'theme.toggle': { title: '切换深浅色主题', keywords: ['深色', '浅色', '外观', '主题'] },
  'sidebar.toggle': { title: '显示或隐藏侧边栏', keywords: ['折叠', '展开', '侧边栏', '导航'] },
  'settings.open': { title: '打开设置', keywords: ['设置', '偏好', '选项'] },
  'whatsNew.show': { title: '更新日志', keywords: ['更新日志', '新功能', '版本'] },
  'update.check': { title: '检查更新…', keywords: ['更新', '升级', '版本'] },
  'shortcuts.show': { title: '快捷键', keywords: ['快捷键', '帮助'] },
  'semantic.enable': { title: '启用语义搜索', keywords: ['语义搜索', '向量', 'ai', '相似'] },
  'index.rebuild': { title: '重建搜索索引', keywords: ['索引', '重建', '刷新'] },
  'dev.toggleDevtools': { title: '开发者工具', keywords: ['开发者工具', '调试', '控制台'] },
} as const satisfies Record<string, CommandCopy>

export interface WhatsNewCopy {
  readonly title: string
  readonly body: string
}

const ZH_MENUS_TITLE = '代码块、图片与嵌入内容菜单'
const ZH_MENUS_BODY =
  '现在可通过菜单对代码块、图片、X 帖子和 YouTube 视频进行复制、转换或删除操作。'

export const ZH_WHATS_NEW: Readonly<Record<string, WhatsNewCopy>> = {
  neist: {
    title: 'Reflect Personal 正式更名为 Neist',
    body: '原有笔记和设置已保留，之前复制的笔记链接仍可使用。',
  },
  'chinese-language': {
    title: '支持简体中文',
    body: `${APP_NAME} 现已支持简体中文界面，可在设置中自由切换语言。`,
  },
  'gpt-6-3-astra': {
    title: '新增 AI 模型',
    body: '现已支持 GPT-6.3 Astra、GPT-6.2 Astra、GPT-6.2 Sol 和 Gemini 4 Neon。',
  },
  'selection-ai-button-setting': {
    title: '划词 AI 按钮设置',
    body: '划词悬浮的 AI 按钮现在仅在配置了 AI 服务商后显示，且可在设置中关闭。',
  },
  'search-keyboard-shortcuts': {
    title: '搜索快捷键',
    body: '支持按分类浏览快捷键，或通过操作名称和按键组合快速搜索。',
  },
  'background-updates': {
    title: '自动后台更新',
    body: `${APP_NAME} 现支持在后台自动安装更新。重启即可体验新版本，也可在设置中关闭此选项。`,
  },
  'updates-in-settings': {
    title: '在设置中检查更新',
    body: '现在可以在设置中查看当前版本，并手动检查和安装更新。',
  },
  'windows-title-bar-theme': {
    title: '标题栏随主题变化',
    body: `窗口标题栏现在会自动跟随当前 ${APP_NAME} 主题的深浅色外观。`,
  },
  'icloud-keep-downloaded': {
    title: 'iCloud 下载提示',
    body: '当笔记持续等待从 iCloud 下载时，设置页会提示开启“保持下载”。',
  },
  'system-ssh': {
    title: '系统 SSH 协议同步',
    body: 'SSH 远程仓库现在直接使用系统 SSH，支持你的 SSH 配置、代理和硬件密钥。',
  },
  'back-restores-cursor': {
    title: '返回时保留光标位置',
    body: '通过后退或前进回到某篇笔记时，光标会自动恢复到上次编辑的位置。',
  },
  'title-cursor-on-open': {
    title: '修复标题光标位置',
    body: '修复了打开笔记时光标停在标题开头、导致按回车键意外拆分标题的问题。',
  },
  'note-window-shortcuts': {
    title: '独立窗口快捷键修复',
    body: '修复了在独立笔记窗口中按下应用快捷键无响应或未激活主窗口的问题。',
  },
  'chatgpt-plan': {
    title: '使用你的 ChatGPT 套餐',
    body: '在设置中登录 ChatGPT 账号即可直接使用你的套餐调用 AI 功能，无需额外配置 API 密钥。',
  },
  'mobile-swipe-to-delete': {
    title: '左滑删除',
    body: '在列表项上向左滑动到底即可快速删除任务或笔记。',
  },
  'semantic-search-mobile': {
    title: '语义搜索',
    body: '在设置中启用语义搜索后，“全部笔记”中的搜索将理解语义，不再局限于字面匹配。',
  },
  'semantic-search-desktop': {
    title: '全新语义搜索模型',
    body: '语义搜索已升级为支持 100 多种语言的新模型，中文检索更准确。',
  },
  'right-click-menus': {
    title: '右键快捷菜单',
    body: '在任务、“全部笔记”列表或置顶笔记上右键点击即可快速执行常用操作。',
  },
  'palette-ask-macos': {
    title: '在搜索面板中直接提问',
    body: '在 ⌘K 搜索框中输入问题后，按 ⌘J 即可直接发送给 AI 对话。',
  },
  'palette-ask-windows-linux': {
    title: '在搜索面板中直接提问',
    body: '在 Ctrl+K 搜索框中输入问题后，按 Ctrl+J 即可直接发送给 AI 对话。',
  },
  'retry-transcriptions': {
    title: '重试失败的语音转写',
    body: '设置中现已列出转写失败的语音备忘，可随时重新转写。',
  },
  'faster-typing': {
    title: '输入更流畅',
    body: '优化了长篇笔记中的打字响应速度，编辑体验更顺滑。',
  },
  'mobile-keep-place': {
    title: '记住浏览位置',
    body: '切换标签页或关闭笔记后，日志、全部笔记与任务列表会保留原来的滚动位置。',
  },
  'share-logs': {
    title: '导出应用日志',
    body: `现在可以直接从设置页面导出并分享 ${APP_NAME} 的运行日志。`,
  },
  'linked-day-backlinks': {
    title: '未来日期的反向链接',
    body: '修复了链接到未来日期的任务与笔记未在当天显示的问题。',
  },
  'ipad-hardware-keyboard': {
    title: 'iPad 外接键盘修复',
    body: '修复了 iPad 连接外接键盘时，方向键移动侧边栏焦点而非编辑器光标的问题。',
  },
  'recently-opened-notes-macos': {
    title: '最近打开的笔记',
    body: '按 ⌘K 即可查看你最近打开过的笔记。',
  },
  'recently-opened-notes-windows-linux': {
    title: '最近打开的笔记',
    body: '按 Ctrl+K 即可查看你最近打开过的笔记。',
  },
  'recently-opened-notes-ipad': {
    title: '最近打开的笔记',
    body: '在 iPad 上打开“快速切换”即可查看最近打开过的笔记。',
  },
  'faster-note-switching': {
    title: '快速切换笔记',
    body: '在笔记之间跳转无需等待，切回已打开的笔记时编辑状态立即可用。',
  },
  'faster-tasks-list': {
    title: '任务列表性能优化',
    body: '即使包含数千条任务，任务列表依然可以流畅滚动。',
  },
  'print-note-macos': {
    title: '打印笔记',
    body: '按 ⌘P 即可打印当前笔记或导出为 PDF。',
  },
  'print-note-windows-linux': {
    title: '打印笔记',
    body: '按 Ctrl+P 即可打印当前笔记或导出为 PDF。',
  },
  'cli-tasks': {
    title: '命令行任务查询',
    body: '外部 Agent 现可通过 `reflect tasks` 读取待办任务，可在 设置 → 外部 Agent 中配置。',
  },
  'claude-fable-5-2': {
    title: '新增 AI 模型',
    body: '现已支持 Claude Fable 5.2、Gemini 4 Hydrogen 和 Gemini 4 Carbon。',
  },
  'liquid-glass': {
    title: '全新界面视觉',
    body: '采用全新的 Liquid Glass 视觉设计。',
  },
  'mobile-keyboard-shortcuts': {
    title: '快捷键支持',
    body: '连接外接键盘时现已支持桌面端同款快捷键。',
  },
  'mobile-faster-sync': {
    title: '同步提速',
    body: '跨设备同步笔记的速度现已大幅提升。',
  },
  'smoother-gestures': {
    title: '更顺滑的手势交互',
    body: '滑动、底部面板和图片拖拽手势响应更快、过渡更自然。',
  },
  'gpt-6-1-terra': {
    title: '新增 AI 模型',
    body: '现已支持选择 GPT-6.1 Terra 和 Gemini Flash Lite Latest。',
  },
  'mermaid-all-types': {
    title: '完整 Mermaid 图表支持',
    body: '支持在笔记中渲染思维导图、饼图、甘特图、时间线、桑基图等所有 Mermaid 图表类型。',
  },
  'quick-note-parent': {
    title: '自定义快速记录位置',
    body: '来自 Siri、快捷指令和操作按钮的记录可写入当日日志指定条目下，可在设置中调整。',
  },
  'ipad-trackpad-scroll': {
    title: 'iPad 触控板滚动修复',
    body: '修复了 iPad 横屏模式下双指触控板滚动方向异常的问题。',
  },
  'node-menus-macos': {
    title: ZH_MENUS_TITLE,
    body: `${ZH_MENUS_BODY} 按 ⌘/ 即可打开菜单。`,
  },
  'node-menus-windows-linux': {
    title: ZH_MENUS_TITLE,
    body: `${ZH_MENUS_BODY} 按 Ctrl+/ 即可打开菜单。`,
  },
  'node-menus-ios': {
    title: ZH_MENUS_TITLE,
    body: `${ZH_MENUS_BODY} 连接键盘时按 ⌘/ 即可打开。`,
  },
  'safari-capture': {
    title: '从 Safari 保存网页',
    body: '在 Safari 设置中开启 Reflect Capture 扩展，即可将网页内容直接保存到日志。',
  },
}

export function localizedAppLocaleText<T>(locale: AppLocale, en: T, zhCN: T): T {
  return locale === 'zh-CN' ? zhCN : en
}
