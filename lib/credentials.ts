import { serverEnv } from './env'
import CryptoJS from 'crypto-js'

export interface CloudCredentials {
  provider: 'aws' | 'gcp' | 'azure'
  credentials: Record<string, string>
  userId: string
  createdAt: Date
  updatedAt: Date
}

export class CredentialsService {
  private static encryptionKey = serverEnv.encryption.key

  static encrypt(data: string): string {
    return CryptoJS.AES.encrypt(data, this.encryptionKey).toString()
  }

  static decrypt(encryptedData: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedData, this.encryptionKey)
    return bytes.toString(CryptoJS.enc.Utf8)
  }

  static async storeCredentials(userId: string, provider: string, credentials: Record<string, string>) {
    // Encrypt sensitive credentials before storing
    const encryptedCredentials = Object.entries(credentials).reduce((acc, [key, value]) => {
      acc[key] = this.encrypt(value)
      return acc
    }, {} as Record<string, string>)

    // In a real implementation, this would save to your database
    // For now, we'll simulate the storage
    const credentialData: CloudCredentials = {
      provider: provider as 'aws' | 'gcp' | 'azure',
      credentials: encryptedCredentials,
      userId,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    console.log('Storing encrypted credentials:', { provider, userId })
    return credentialData
  }

  static async getCredentials(userId: string, provider: string): Promise<Record<string, string> | null> {
    // In a real implementation, this would fetch from your database
    // For now, we'll return null to simulate no stored credentials
    return null
  }

  static async deleteCredentials(userId: string, provider: string): Promise<boolean> {
    // In a real implementation, this would delete from your database
    console.log('Deleting credentials:', { provider, userId })
    return true
  }

  static maskCredential(credential: string): string {
    if (!credential || credential.length < 8) return '••••••••'
    return credential.slice(0, 4) + '••••••••' + credential.slice(-4)
  }
}
