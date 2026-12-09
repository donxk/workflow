export function normalizePhone(phone: string): string {
  return phone.replace(/[^\d+]/g, '')
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15
}
