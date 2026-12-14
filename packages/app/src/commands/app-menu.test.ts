import { DEEP_LINK_SCHEME } from '@reflect/core'
import { isNotNullish } from '@ocavue/utils'
import { describe, expect, it } from 'vitest'
import { APP_MENU_LAYOUT, getAppMenuLayout } from './app-menu.ts'

describe('APP_MENU_LAYOUT', () => {
  it('keeps the brand and deep links consistent across both menu languages', () => {
    const personal = import.meta.env.VITE_NEIST === '1'
    const name = personal ? 'Neist' : 'Reflect'
    const about = personal ? { name, credits: 'Where thoughts meet.' } : null
    expect(DEEP_LINK_SCHEME).toBe(personal ? 'reflect-personal' : 'reflect')
    expect(getAppMenuLayout('en')[0]?.entries[0]).toMatchObject({
      text: `About ${name}`,
      item: { About: about },
    })
    expect(getAppMenuLayout('zh-CN')[0]?.entries[0]).toMatchObject({
      text: `关于 ${name}`,
      item: { About: about },
    })
  })

  it('lists each command at most once across the whole menu', () => {
    const referenced = APP_MENU_LAYOUT.flatMap((submenu) => {
      return submenu.entries
        .map((entry) => (entry.kind === 'command' ? entry.commandId : null))
        .filter(isNotNullish)
    })
    expect(new Set(referenced).size).toBe(referenced.length)
  })

  it('builds localized Chinese menu titles when locale is zh-CN', () => {
    const zhMenu = getAppMenuLayout('zh-CN')
    expect(zhMenu.map((submenu) => submenu.text)).toEqual([
      import.meta.env.VITE_NEIST === '1' ? 'Neist' : 'Reflect',
      '文件',
      '编辑',
      '视图',
      '窗口',
      '帮助',
    ])
  })
})
