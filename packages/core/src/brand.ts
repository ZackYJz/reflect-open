// This is a build flag, never a preference that can change during a session.
declare global {
  interface ImportMetaEnv {
    readonly VITE_NEIST?: string
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}

export const IS_NEIST = import.meta.env?.VITE_NEIST === '1'
export const APP_NAME = IS_NEIST ? 'Neist' : 'Reflect'
export const APP_TAGLINE = IS_NEIST ? 'Where thoughts meet.' : null
