import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc
} from 'firebase/firestore'
import type { Address, UserProfile } from '~/types'
import type { FirebaseBundle } from '~/plugins/firebase.client'

const DEMO_USER_KEY = 'amazon_tr_demo_user'
const DEMO_ADDRESSES_KEY = 'amazon_tr_demo_addresses'

const DEFAULT_DEMO_USER: UserProfile = {
  uid: 'demo-user-001',
  email: 'demo@amazon.com.tr',
  displayName: 'Mehmet Yılmaz',
  phone: '+90 532 000 00 00',
  isPrime: true,
  primeSince: '2024-03-15',
  createdAt: '2024-01-10T10:00:00.000Z'
}

const DEFAULT_DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-default-1',
    userId: 'demo-user-001',
    label: 'Ev',
    fullName: 'Mehmet Yılmaz',
    phone: '0532 000 00 00',
    city: 'Kocaeli',
    district: 'İzmit',
    streetAddress: 'Yenişehir Mah. Demokrasi Blv. No: 42 D: 5',
    postalCode: '41050',
    isDefault: true
  },
  {
    id: 'addr-default-2',
    userId: 'demo-user-001',
    label: 'İş',
    fullName: 'Mehmet Yılmaz',
    phone: '0532 000 00 01',
    city: 'Kocaeli',
    district: 'Gebze',
    streetAddress: 'Bilişim Vadisi Cad. A Blok No: 12',
    postalCode: '41400',
    isDefault: false
  }
]

function getFirebase(): FirebaseBundle | null {
  if (!import.meta.client) return null
  const nuxtApp = useNuxtApp()
  return (nuxtApp.$firebase as FirebaseBundle | undefined) ?? null
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const addresses = ref<Address[]>([])
  const initialized = ref(false)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null)
  const defaultAddress = computed(() => addresses.value.find((a) => a.isDefault) ?? addresses.value[0] ?? null)

  function loadLocalAddresses(): void {
    if (!import.meta.client) return
    const raw = localStorage.getItem(DEMO_ADDRESSES_KEY)
    if (raw) {
      try {
        addresses.value = JSON.parse(raw) as Address[]
        return
      } catch {
        addresses.value = [...DEFAULT_DEMO_ADDRESSES]
      }
    } else {
      addresses.value = [...DEFAULT_DEMO_ADDRESSES]
      localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify(addresses.value))
    }
  }

  function persistLocalAddresses(): void {
    if (!import.meta.client) return
    localStorage.setItem(DEMO_ADDRESSES_KEY, JSON.stringify(addresses.value))
  }

  async function initAuth(): Promise<void> {
    if (initialized.value || !import.meta.client) return
    const fb = getFirebase()

    if (fb?.configured && fb.auth && fb.db) {
      await new Promise<void>((resolve) => {
        onAuthStateChanged(fb.auth!, async (fbUser) => {
          if (fbUser) {
            const profileSnap = await getDoc(doc(fb.db!, 'users', fbUser.uid))
            if (profileSnap.exists()) {
              user.value = profileSnap.data() as UserProfile
            } else {
              const profile: UserProfile = {
                uid: fbUser.uid,
                email: fbUser.email ?? '',
                displayName: fbUser.displayName ?? 'Amazon Kullanıcısı',
                isPrime: false,
                createdAt: new Date().toISOString()
              }
              await setDoc(doc(fb.db!, 'users', fbUser.uid), profile)
              user.value = profile
            }
            await fetchAddresses()
          } else {
            user.value = null
            addresses.value = []
          }
          initialized.value = true
          resolve()
        })
      })
      return
    }

    const rawUser = localStorage.getItem(DEMO_USER_KEY)
    if (rawUser) {
      try {
        user.value = JSON.parse(rawUser) as UserProfile
        loadLocalAddresses()
      } catch {
        user.value = null
      }
    }
    initialized.value = true
  }

  async function login(email: string, password: string): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const fb = getFirebase()
      if (fb?.configured && fb.auth && fb.db) {
        const cred = await signInWithEmailAndPassword(fb.auth, email, password)
        const profileSnap = await getDoc(doc(fb.db, 'users', cred.user.uid))
        user.value = profileSnap.exists()
          ? (profileSnap.data() as UserProfile)
          : {
              uid: cred.user.uid,
              email: cred.user.email ?? email,
              displayName: cred.user.displayName ?? 'Kullanıcı',
              isPrime: false,
              createdAt: new Date().toISOString()
            }
        await fetchAddresses()
        return true
      }

      if (email.trim().toLowerCase() === DEFAULT_DEMO_USER.email && password === 'password123') {
        user.value = { ...DEFAULT_DEMO_USER }
      } else if (password.length >= 6) {
        user.value = {
          uid: `demo-${Date.now()}`,
          email: email.trim(),
          displayName: email.split('@')[0] || 'Kullanıcı',
          isPrime: false,
          createdAt: new Date().toISOString()
        }
      } else {
        error.value = 'E-posta veya şifre hatalı. Demo giriş: demo@amazon.com.tr / password123'
        return false
      }
      if (import.meta.client) {
        localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user.value))
      }
      loadLocalAddresses()
      return true
    } catch {
      error.value = 'Giriş yapılamadı. Lütfen bilgilerinizi kontrol edin.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function register(displayName: string, email: string, password: string): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const fb = getFirebase()
      if (fb?.configured && fb.auth && fb.db) {
        const cred = await createUserWithEmailAndPassword(fb.auth, email, password)
        await updateProfile(cred.user, { displayName })
        const profile: UserProfile = {
          uid: cred.user.uid,
          email,
          displayName,
          isPrime: false,
          createdAt: new Date().toISOString()
        }
        await setDoc(doc(fb.db, 'users', cred.user.uid), profile)
        user.value = profile
        addresses.value = []
        return true
      }

      const profile: UserProfile = {
        uid: `demo-${Date.now()}`,
        email: email.trim(),
        displayName: displayName.trim(),
        isPrime: false,
        createdAt: new Date().toISOString()
      }
      user.value = profile
      if (import.meta.client) {
        localStorage.setItem(DEMO_USER_KEY, JSON.stringify(profile))
      }
      loadLocalAddresses()
      return true
    } catch {
      error.value = 'Hesap oluşturulurken bir hata oluştu.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function sendPasswordReset(email: string): Promise<boolean> {
    loading.value = true
    error.value = null
    try {
      const fb = getFirebase()
      if (fb?.configured && fb.auth) {
        await sendPasswordResetEmail(fb.auth, email)
      }
      return true
    } catch {
      error.value = 'Şifre sıfırlama bağlantısı gönderilemedi.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function logout(): Promise<void> {
    const fb = getFirebase()
    if (fb?.configured && fb.auth) {
      await signOut(fb.auth)
    }
    user.value = null
    addresses.value = []
    if (import.meta.client) {
      localStorage.removeItem(DEMO_USER_KEY)
    }
  }

  async function updateUserProfile(patch: Partial<Pick<UserProfile, 'displayName' | 'phone' | 'isPrime'>>): Promise<void> {
    if (!user.value) return
    const updated: UserProfile = {
      ...user.value,
      ...patch,
      primeSince: patch.isPrime ? user.value.primeSince ?? new Date().toISOString() : user.value.primeSince
    }
    user.value = updated
    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await setDoc(doc(fb.db, 'users', updated.uid), updated, { merge: true })
    } else if (import.meta.client) {
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(updated))
    }
  }

  async function fetchAddresses(): Promise<void> {
    if (!user.value) return
    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      const snap = await getDocs(collection(fb.db, 'addresses'))
      addresses.value = snap.docs
        .map((d) => d.data() as Address)
        .filter((a) => a.userId === user.value?.uid)
      return
    }
    loadLocalAddresses()
  }

  async function saveAddress(addr: Omit<Address, 'id' | 'userId'> & { id?: string }): Promise<Address> {
    const uid = user.value?.uid ?? 'demo-user-001'
    const id = addr.id ?? `addr-${Date.now()}`
    const full: Address = { ...addr, id, userId: uid }

    if (full.isDefault) {
      addresses.value = addresses.value.map((a) => ({ ...a, isDefault: false }))
    }

    const idx = addresses.value.findIndex((a) => a.id === id)
    if (idx >= 0) {
      addresses.value[idx] = full
    } else {
      addresses.value.push(full)
    }

    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await setDoc(doc(fb.db, 'addresses', id), full)
    } else {
      persistLocalAddresses()
    }
    return full
  }

  async function deleteAddress(id: string): Promise<void> {
    addresses.value = addresses.value.filter((a) => a.id !== id)
    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await deleteDoc(doc(fb.db, 'addresses', id))
    } else {
      persistLocalAddresses()
    }
  }

  return {
    user,
    addresses,
    initialized,
    loading,
    error,
    isAuthenticated,
    defaultAddress,
    initAuth,
    login,
    register,
    sendPasswordReset,
    logout,
    updateUserProfile,
    fetchAddresses,
    saveAddress,
    deleteAddress
  }
})
