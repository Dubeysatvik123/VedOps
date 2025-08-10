import CryptoJS from 'crypto-js'

if (!process.env.ENCRYPTION_KEY) {
  throw new Error('ENCRYPTION_KEY environment variable is required')
}

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY

export function encrypt(text: string): string {
  return CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString()
}

export function decrypt(encryptedText: string): string {
  const bytes = CryptoJS.AES.decrypt(encryptedText, ENCRYPTION_KEY)
  return bytes.toString(CryptoJS.enc.Utf8)
}

export function maskCredential(credential: string): string {
  if (!credential || credential.length < 8) return '••••••••'
  return credential.slice(0, 4) + '••••••••' + credential.slice(-4)
}
