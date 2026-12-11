import { THEME_SCRIPT } from './constants'

export type ThemeScriptProps = {
  /** CSP nonce, for apps that allow inline scripts by nonce instead of `THEME_SCRIPT_HASH`. */
  nonce?: string
}

/** Renders `THEME_SCRIPT` inline; put it in the document `<head>` so the theme is set before the first paint. */
export const ThemeScript = ({ nonce }: ThemeScriptProps) => (
  <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
)
