import { APP_NAME, APP_TAGLINE, type AppLocale } from '@reflect/core'
import { localizedAppCommandTitle, type AppCommandId } from './app-commands.ts'
import type {
  AppMenuEntry,
  AppMenuService,
  AppSubmenuLayout,
  NativeMenuPredefinedItem,
} from './app-menu-service.ts'

/**
 * The native macOS application menu, ported from the Reflect Classic Electron
 * menu. Activations run through `CommandService.trigger`, the same path as
 * keydown bindings, so menu clicks respect the blocks of modal screens.
 */

function command(commandId: AppCommandId, text?: string): AppMenuEntry {
  return { kind: 'command', commandId, text }
}

function predefined(item: NativeMenuPredefinedItem, text?: string): AppMenuEntry {
  return { kind: 'predefined', item, text }
}

function separator(): AppMenuEntry {
  return predefined('Separator')
}

export function getAppMenuLayout(locale: AppLocale = 'en'): readonly AppSubmenuLayout[] {
  const zh = locale === 'zh-CN'
  const cmd = (id: AppCommandId, overrideEn?: string, overrideZh?: string) => {
    if (zh) {
      return command(id, overrideZh ?? localizedAppCommandTitle(id, 'zh-CN'))
    }
    return command(id, overrideEn)
  }

  return [
    {
      text: APP_NAME,
      entries: [
        predefined(
          { About: APP_TAGLINE ? { name: APP_NAME, credits: APP_TAGLINE } : null },
          zh ? `关于 ${APP_NAME}` : `About ${APP_NAME}`,
        ),
        cmd('whatsNew.show'),
        cmd('update.check'),
        separator(),
        cmd('settings.open', 'Settings…', '设置…'),
        separator(),
        predefined('Services', zh ? '服务' : undefined),
        separator(),
        predefined('Hide', zh ? `隐藏 ${APP_NAME}` : `Hide ${APP_NAME}`),
        predefined('HideOthers', zh ? '隐藏其他' : undefined),
        predefined('ShowAll', zh ? '全部显示' : undefined),
        separator(),
        predefined('Quit', zh ? `退出 ${APP_NAME}` : `Quit ${APP_NAME}`),
      ],
    },
    {
      text: zh ? '文件' : 'File',
      entries: [
        cmd('note.new'),
        cmd('note.attachFile'),
        separator(),
        cmd('note.copyPath'),
        cmd('note.copyDeepLink'),
        separator(),
        cmd('note.print'),
        separator(),
        predefined('CloseWindow', zh ? '关闭窗口' : undefined),
      ],
    },
    {
      text: zh ? '编辑' : 'Edit',
      entries: [
        predefined('Undo', zh ? '撤销' : undefined),
        predefined('Redo', zh ? '重做' : undefined),
        separator(),
        predefined('Cut', zh ? '剪切' : undefined),
        predefined('Copy', zh ? '拷贝' : undefined),
        predefined('Paste', zh ? '粘贴' : undefined),
        predefined('SelectAll', zh ? '全选' : undefined),
        separator(),
        cmd('note.find'),
        cmd('note.findNext'),
        cmd('note.findPrevious'),
      ],
    },
    {
      text: zh ? '视图' : 'View',
      entries: [
        cmd('palette.open'),
        cmd('nav.today'),
        cmd('nav.allNotes'),
        cmd('nav.tasks'),
        cmd('chat.open'),
        separator(),
        cmd('history.back'),
        cmd('history.forward'),
        separator(),
        cmd('sidebar.toggle'),
        separator(),
        cmd('dev.toggleDevtools'),
      ],
    },
    {
      text: zh ? '窗口' : 'Window',
      nsAppRole: 'windows',
      entries: [
        cmd('note.openInNewWindow'),
        separator(),
        predefined('Minimize', zh ? '最小化' : undefined),
        predefined('Maximize', zh ? '缩放' : 'Zoom'),
        separator(),
        predefined('BringAllToFront', zh ? '前置全部窗口' : undefined),
      ],
    },
    {
      text: zh ? '帮助' : 'Help',
      nsAppRole: 'help',
      entries: [cmd('shortcuts.show')],
    },
  ]
}

/**
 * The native menu structure. macOS replaces the first submenu's title with the
 * app name.
 */
export const APP_MENU_LAYOUT: readonly AppSubmenuLayout[] = getAppMenuLayout('en')

/**
 * Call once at startup, and again if the display language changes.
 *
 * macOS-only: other desktop platforms would render an in-window menubar, and
 * every shortcut already works there through the keydown path. `useCommandKeys`
 * prevents the default for most keys, so a focused webview never double-fires
 * a command. It exempts the sidebar toggle, so the menu owns that key.
 */
export async function installAppMenu(
  appMenu: AppMenuService,
  locale: AppLocale = 'en',
): Promise<void> {
  await appMenu.install(getAppMenuLayout(locale))
}
