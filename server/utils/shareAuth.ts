import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

export function hashSharePassword(password: string): string {
  const salt = randomBytes(16)
  const hash = scryptSync(password, salt, 32)

  return `${salt.toString('base64url')}:${hash.toString('base64url')}`
}

export function verifySharePassword(
  password: string,
  stored: string
): boolean {
  const [saltPart, hashPart] = stored.split(':')

  if (!saltPart || !hashPart) {
    return false
  }

  try {
    const expected = Buffer.from(hashPart, 'base64url')
    const actual = scryptSync(
      password,
      Buffer.from(saltPart, 'base64url'),
      expected.length
    )

    return expected.length === actual.length && timingSafeEqual(expected, actual)
  } catch {
    return false
  }
}
