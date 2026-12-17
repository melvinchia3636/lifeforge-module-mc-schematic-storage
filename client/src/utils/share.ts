export const SHARE_MODULE_NAME = 'melvinchia3636--mc-schematic-storage'

export function getShareUrl(token: string): string {
  return `${window.location.origin}/share/${SHARE_MODULE_NAME}?token=${encodeURIComponent(token)}`
}
