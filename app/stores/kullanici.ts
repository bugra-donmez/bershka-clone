import { defineStore } from 'pinia'
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth'

import type { Kullanici } from '~/types/kullanici'

export type { Kullanici }

function girisHataMesaji(kod: string | undefined) {
  switch (kod) {
    case 'auth/email-already-in-use': return 'Bu e-posta zaten kayıtlı.'
    case 'auth/invalid-email': return 'Geçersiz e-posta adresi.'
    case 'auth/weak-password': return 'Şifre en az 6 karakter olmalı.'
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password': return 'E-posta veya şifre hatalı.'
    case 'auth/too-many-requests': return 'Çok fazla deneme yaptın, biraz bekle.'
    default: return 'Bir hata oluştu, tekrar dene.'
  }
}

export const useKullaniciStore = defineStore('kullanici', {
  state: () => ({
    kullanici: null as Kullanici | null,
    hazir: false
  }),

  actions: {
    async kayitOl(ad: string, email: string, sifre: string) {
      const { $auth } = useNuxtApp()
      try {
        const sonuc = await createUserWithEmailAndPassword($auth, email, sifre)
        await updateProfile(sonuc.user, { displayName: ad })
        this.kullanici = { uid: sonuc.user.uid, email, ad }
      } catch (e: unknown) {
        throw new Error(girisHataMesaji(hataKodu(e)))
      }
    },

    async girisYap(email: string, sifre: string, surdur = true) {
  const { $auth } = useNuxtApp()
  try {
    await setPersistence($auth, surdur ? browserLocalPersistence : browserSessionPersistence)
    await signInWithEmailAndPassword($auth, email, sifre)
  } catch (e: unknown) {
    throw new Error(girisHataMesaji(hataKodu(e)))
  }
},

async hesapOlustur(email: string, sifre: string, surdur = true) {
  const { $auth } = useNuxtApp()
  try {
    await setPersistence($auth, surdur ? browserLocalPersistence : browserSessionPersistence)
    const sonuc = await createUserWithEmailAndPassword($auth, email, sifre)
    this.kullanici = { uid: sonuc.user.uid, email, ad: '' }
  } catch (e: unknown) {
    throw new Error(girisHataMesaji(hataKodu(e)))
  }
},

async sifreSifirla(email: string) {
  const { $auth } = useNuxtApp()
  try {
    await sendPasswordResetEmail($auth, email)
  } catch (e: unknown) {
    throw new Error(girisHataMesaji(hataKodu(e)))
  }
},

    async cikisYap() {
      const { $auth } = useNuxtApp()
      await signOut($auth)
    }
  }
})