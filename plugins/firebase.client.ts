import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseBundle {
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
  configured: boolean
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const apiKey = config.public.firebaseApiKey
  const projectId = config.public.firebaseProjectId
  const appId = config.public.firebaseAppId

  const configured = Boolean(apiKey && projectId && appId && !apiKey.includes('YOUR_'))

  const bundle: FirebaseBundle = {
    app: null,
    auth: null,
    db: null,
    configured
  }

  if (configured) {
    try {
      const app = initializeApp({
        apiKey,
        authDomain: config.public.firebaseAuthDomain,
        projectId,
        storageBucket: config.public.firebaseStorageBucket,
        messagingSenderId: config.public.firebaseMessagingSenderId,
        appId
      })
      bundle.app = app
      bundle.auth = getAuth(app)
      bundle.db = getFirestore(app)
    } catch (error) {
      console.warn('[Firebase] Başlatılamadı, Demo/LocalStorage moduna geçildi.', error)
      bundle.configured = false
    }
  }

  return {
    provide: {
      firebase: bundle
    }
  }
})
