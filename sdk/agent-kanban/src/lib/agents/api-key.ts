const CURSOR_API_KEY_PREFIXES = ["crsr_", "grok_"] as const

export const CURSOR_API_KEY_PLACEHOLDER = "crsr_... or grok_..."

export const CURSOR_API_KEY_PREFIX_ERROR =
  "Cursor API keys start with crsr_ or grok_. Please check the key and try again."

export function isSupportedCursorApiKey(value: string): boolean {
  const trimmed = value.trim()
  return CURSOR_API_KEY_PREFIXES.some((prefix) => trimmed.startsWith(prefix))
}
