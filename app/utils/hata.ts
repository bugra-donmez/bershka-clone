// catch (e: unknown) bloklarında hatayı güvenle daraltmak için yardımcılar
export function hataMesaji(e: unknown): string {
  if (e instanceof Error) return e.message
  if (typeof e === 'string') return e
  if (typeof e === 'object' && e !== null && 'message' in e && typeof e.message === 'string') return e.message
  return 'Bir hata oluştu, tekrar dene.'
}

// Firebase hatalarındaki `code` alanı (ör. 'auth/invalid-credential')
export function hataKodu(e: unknown): string | undefined {
  if (typeof e === 'object' && e !== null && 'code' in e && typeof e.code === 'string') return e.code
  return undefined
}
