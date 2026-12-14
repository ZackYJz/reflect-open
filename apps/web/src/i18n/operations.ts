import type { AppLocale } from '@reflect/core'

const ZH_OPERATION_LABELS: Readonly<Record<string, string>> = {
  'Attaching file': '添加附件',
  'Backing up': '备份中',
  'Completing task': '完成任务',
  'Copying deep link': '复制应用内链接',
  'Copying note path': '复制笔记路径',
  'Copying the gist link': '复制私密链接',
  'Copying the reply': '复制回复',
  'Deep link copied': '已复制应用内链接',
  'Describing assets': '正在识别附件内容',
  Dismiss: '忽略',
  'Gist link copied': '已复制私密链接',
  'Inserting template': '插入模板',
  'Loading settings': '加载设置',
  'Note path copied': '已复制笔记路径',
  'Opening attachment': '打开附件',
  'Opening link': '打开链接',
  'Opening note menu': '打开笔记菜单',
  'Opening task menu': '打开任务菜单',
  'Published URL copied': '已复制公开链接',
  'Copying the published URL': '复制公开链接',
  'Publishing gist': '正在创建私密链接',
  'Rebuilding search index': '正在重建搜索索引',
  'Removing ChatGPT': '移除 ChatGPT',
  'Reopening task': '重新打开任务',
  'Refreshing ChatGPT models': '正在刷新 ChatGPT 模型列表',
  'Revealing note': '在文件管理器中显示笔记',
  'Saving audio memo': '保存语音备忘',
  'Saving capture': '保存剪藏',
  'Saving settings': '保存设置',
  'Saving task': '保存任务',
  'Search index unavailable': '搜索索引不可用',
  Syncing: '正在同步',
  'Transcribing audio memo': '正在转写语音备忘',
  'Trashing note': '正在移至废纸篓',
  'Trashing notes': '正在移至废纸篓',
  'Trashing template': '正在删除模板',
  'Unpublishing gist': '正在取消私密链接',
  'Updating pin': '更新置顶状态',
  'Updating privacy': '更新私密状态',
  'Updating task': '更新任务',
}

const ZH_OPERATION_MESSAGES: Readonly<Record<string, string>> = {
  'No graph is open.': '当前未打开任何笔记库。',
  'No graph is open': '当前未打开任何笔记库',
  'No open note to insert into': '当前没有可插入的打开笔记',
  'The note has changed — try again in a moment.': '笔记内容已变更，请稍后再试。',
}

/**
 * Translates operation labels produced by `@reflect/core` and `@reflect/app`
 * services when rendering toasts and mobile pills.
 */
export function localizeOperationLabel(label: string, locale: AppLocale): string {
  if (locale !== 'zh-CN') {
    return label
  }
  const exact = ZH_OPERATION_LABELS[label]
  if (exact !== undefined) {
    return exact
  }
  const naming = /^Naming "(.+)"$/.exec(label)
  if (naming) {
    return `正在命名为“${naming[1]}”`
  }
  const renaming = /^Renaming "(.+)" → "(.+)"$/.exec(label)
  if (renaming) {
    return `正在重命名“${renaming[1]}” → “${renaming[2]}”`
  }
  if (label.startsWith('Removing ')) {
    return `正在移除 ${label.slice('Removing '.length)}`
  }
  return label
}

export function localizeOperationMessage(message: string, locale: AppLocale): string {
  if (locale !== 'zh-CN') {
    return message
  }
  const exact = ZH_OPERATION_MESSAGES[message]
  if (exact !== undefined) {
    return exact
  }
  if (message.startsWith('Unrecognized link: ')) {
    return `无法识别的链接：${message.slice('Unrecognized link: '.length)}`
  }
  if (message.startsWith('Note not found: ')) {
    return `找不到笔记：${message.slice('Note not found: '.length)}`
  }
  if (message.startsWith('Too large to back up (kept local): ')) {
    return `文件过大，暂未备份（已保留在本地）：${message.slice('Too large to back up (kept local): '.length)}`
  }
  return message
}
