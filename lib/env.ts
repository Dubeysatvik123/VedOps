// Client-side environment variables (safe to expose)
export const clientEnv = {
  firebase: {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  },
  analytics: {
    id: process.env.NEXT_PUBLIC_ANALYTICS_ID,
  }
}

// Server-side environment variables (never exposed to client)
export const serverEnv = {
  auth: {
    secret: process.env.NEXTAUTH_SECRET!,
    url: process.env.NEXTAUTH_URL!,
  },
  oauth: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  cloud: {
    aws: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      region: process.env.AWS_REGION || 'us-east-1',
    },
    gcp: {
      projectId: process.env.GCP_PROJECT_ID!,
      clientEmail: process.env.GCP_CLIENT_EMAIL!,
      privateKey: process.env.GCP_PRIVATE_KEY!,
    },
    azure: {
      clientId: process.env.AZURE_CLIENT_ID!,
      clientSecret: process.env.AZURE_CLIENT_SECRET!,
      tenantId: process.env.AZURE_TENANT_ID!,
    },
  },
  ai: {
    openai: process.env.OPENAI_API_KEY!,
    anthropic: process.env.ANTHROPIC_API_KEY!,
    langchain: process.env.LANGCHAIN_API_KEY!,
  },
  database: {
    url: process.env.DATABASE_URL!,
  },
  encryption: {
    key: process.env.ENCRYPTION_KEY!,
  },
  webhooks: {
    github: process.env.GITHUB_WEBHOOK_SECRET!,
    slack: process.env.SLACK_WEBHOOK_URL,
    discord: process.env.DISCORD_WEBHOOK_URL,
  },
  monitoring: {
    sentryDsn: process.env.SENTRY_DSN,
  },
}

// Validation function for server environment
export function validateServerEnv() {
  const requiredVars = [
    'NEXTAUTH_SECRET',
    'DATABASE_URL',
    'ENCRYPTION_KEY',
    'OPENAI_API_KEY',
  ]
  
  const missing = requiredVars.filter(key => !process.env[key])
  
  if (missing.length > 0) {
    throw new Error(`Missing required server environment variables: ${missing.join(', ')}`)
  }
}
