<script setup lang="ts">
import type { Address } from '~/types'
import { useOrdersStore } from '~/stores/orders'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  layout: 'checkout',
  middleware: ['cart-not-empty']
})

const cart = useCart()
const auth = useAuthStore()
const ordersStore = useOrdersStore()
const toast = useToast()

const step = ref<1 | 2 | 3>(1)
const showAddressModal = ref(false)
const selectedAddressId = ref(auth.defaultAddress?.id || '')
const shippingSpeed = ref<'standard' | 'express'>('standard')
const promoInput = ref('')
const appliedPromo = ref('')
const discountAmount = ref(0)

const paymentForm = reactive({
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: ''
})

const { errors: payErrors, validateAll: validatePayment } = useFormValidation({
  cardName: { required: true, minLength: 3, message: 'Kart üzerindeki isim en az 3 karakter olmalıdır.' },
  cardNumber: { required: true, pattern: /^\d{16}$/, message: '16 haneli demo kart numarası girin (boşluksuz).' },
  expiry: { required: true, pattern: /^\d{2}\/\d{2}$/, message: 'AA/YY biçiminde girin (ör. 12/28).' },
  cvv: { required: true, pattern: /^\d{3}$/, message: '3 haneli güvenlik kodu girin.' }
})

const selectedAddress = computed<Address | null>(() => {
  return auth.addresses.find((a) => a.id === selectedAddressId.value) ?? auth.defaultAddress ?? {
    id: 'guest-addr',
    userId: auth.user?.uid ?? 'guest',
    label: 'Teslimat Adresi',
    fullName: 'Mehmet Yılmaz',
    phone: '0532 000 00 00',
    city: 'Kocaeli',
    district: 'İzmit',
    streetAddress: 'Yenişehir Mah. Demokrasi Blv. No: 42',
    postalCode: '41050',
    isDefault: true
  }
})

const finalShipping = computed<number>(() => {
  if (shippingSpeed.value === 'express') return 29.9
  return cart.shippingCost.value
})

const grandTotal = computed<number>(() => Math.max(0, cart.subtotal.value + finalShipping.value - discountAmount.value))

function applyPromo(): void {
  const code = promoInput.value.trim().toUpperCase()
  if (code === 'AMAZON10') {
    discountAmount.value = Math.round(cart.subtotal.value * 0.1 * 100) / 100
    appliedPromo.value = code
    toast.show('AMAZON10 uygulandı (%10 indirim)!', 'success')
  } else if (code === 'PRIME50') {
    discountAmount.value = Math.min(50, cart.subtotal.value)
    appliedPromo.value = code
    toast.show('PRIME50 uygulandı (50 TL indirim)!', 'success')
  } else {
    toast.show('Geçersiz kod. Deneyin: AMAZON10 veya PRIME50', 'warning')
  }
}

async function handleSaveAddress(payload: Omit<Address, 'id' | 'userId'> & { id?: string }): Promise<void> {
  const saved = await auth.saveAddress(payload)
  selectedAddressId.value = saved.id
  showAddressModal.value = false
  toast.show('Adres kaydedildi.', 'success')
}

async function completeOrder(): Promise<void> {
  if (!validatePayment({
    cardName: paymentForm.cardName,
    cardNumber: paymentForm.cardNumber.replace(/\s+/g, ''),
    expiry: paymentForm.expiry,
    cvv: paymentForm.cvv
  })) return

  if (!selectedAddress.value) return
  const masked = `**** **** **** ${paymentForm.cardNumber.slice(-4)}`

  await ordersStore.createOrder({
    userId: auth.user?.uid ?? 'demo-user-001',
    items: cart.items.value,
    subtotal: cart.subtotal.value,
    shippingCost: finalShipping.value,
    discountAmount: discountAmount.value,
    paymentMethod: `Kredi Kartı (${masked})`,
    shippingAddress: selectedAddress.value,
    promoCode: appliedPromo.value || undefined,
    deliveryDays: shippingSpeed.value === 'express' ? 1 : 3
  })

  cart.clear()
  void navigateTo('/order-confirmation')
}

useHead({ title: 'Ödeme Adımı — Amazon.com.tr Klon' })
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-8 space-y-4">
      <!-- Step 1: Address -->
      <div class="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border" :class="step === 1 ? 'border-[#FF9900]' : 'border-gray-200 dark:border-slate-700'">
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-base font-bold">1. Teslimat Adresi</h2>
          <AtomsBaseButton variant="outline" size="sm" @click="showAddressModal = true">+ Yeni Adres</AtomsBaseButton>
        </div>
        <div v-if="selectedAddress" class="text-sm text-[#565959] dark:text-slate-300 space-y-1">
          <p class="font-bold text-[#0F1111] dark:text-slate-100">{{ selectedAddress.label }} — {{ selectedAddress.fullName }}</p>
          <p>{{ selectedAddress.streetAddress }}, {{ selectedAddress.district }} / {{ selectedAddress.city }} {{ selectedAddress.postalCode }}</p>
          <p>{{ selectedAddress.phone }}</p>
        </div>
        <div v-if="step === 1" class="mt-4">
          <AtomsBaseButton variant="primary" @click="step = 2">Bu Adresle Devam Et</AtomsBaseButton>
        </div>
      </div>

      <!-- Step 2: Shipping -->
      <div class="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border" :class="step === 2 ? 'border-[#FF9900]' : 'border-gray-200 dark:border-slate-700'">
        <h2 class="text-base font-bold mb-3">2. Kargo Seçeneği</h2>
        <div v-if="step >= 2" class="space-y-2 text-sm">
          <label class="flex items-center justify-between p-3 rounded border border-gray-200 dark:border-slate-700 cursor-pointer">
            <span class="flex items-center gap-2">
              <input v-model="shippingSpeed" type="radio" value="standard" class="accent-[#007185]">
              <span><strong>Standart Teslimat</strong> (2–3 iş günü)</span>
            </span>
            <span class="font-bold">{{ cart.shippingCost.value === 0 ? 'Ücretsiz' : '49,90 TL' }}</span>
          </label>
          <label class="flex items-center justify-between p-3 rounded border border-gray-200 dark:border-slate-700 cursor-pointer">
            <span class="flex items-center gap-2">
              <input v-model="shippingSpeed" type="radio" value="express" class="accent-[#007185]">
              <span><strong>Prime Ekspres Teslimat</strong> (Ertesi gün)</span>
            </span>
            <span class="font-bold">29,90 TL</span>
          </label>
          <AtomsBaseButton v-if="step === 2" variant="primary" class="mt-2" @click="step = 3">Ödeme Adımına Geç</AtomsBaseButton>
        </div>
      </div>

      <!-- Step 3: Payment -->
      <div class="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border" :class="step === 3 ? 'border-[#FF9900]' : 'border-gray-200 dark:border-slate-700'">
        <h2 class="text-base font-bold mb-3">3. Ödeme Bilgileri (Demo)</h2>
        <form v-if="step === 3" class="space-y-3" @submit.prevent="completeOrder">
          <p class="text-xs rounded bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-700 p-2 text-amber-800 dark:text-amber-200">
            Eğitim amaçlı simülasyondur. Örnek kart: 4543123456789012, SKT: 12/28, CVV: 123.
          </p>
          <MoleculesFormField id="pay-name" v-model="paymentForm.cardName" label="Kart Üzerindeki İsim" required :error="payErrors.cardName" />
          <MoleculesFormField id="pay-num" v-model="paymentForm.cardNumber" label="Kart Numarası (16 hane)" placeholder="4543123456789012" required :error="payErrors.cardNumber" />
          <div class="grid grid-cols-2 gap-3">
            <MoleculesFormField id="pay-exp" v-model="paymentForm.expiry" label="Son Kullanma (AA/YY)" placeholder="12/28" required :error="payErrors.expiry" />
            <MoleculesFormField id="pay-cvv" v-model="paymentForm.cvv" label="CVV" placeholder="123" required :error="payErrors.cvv" />
          </div>
          <AtomsBaseButton type="submit" variant="secondary" size="lg" full-width>
            Siparişi Onayla ve Tamamla
          </AtomsBaseButton>
        </form>
      </div>
    </div>

    <!-- Summary -->
    <aside class="lg:col-span-4 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm h-fit space-y-4">
      <h2 class="text-base font-bold">Sipariş Özeti</h2>
      <div class="flex gap-2">
        <AtomsBaseInput v-model="promoInput" placeholder="Kupon kodu (AMAZON10)" />
        <AtomsBaseButton variant="outline" size="sm" @click="applyPromo">Uygula</AtomsBaseButton>
      </div>
      <AtomsBaseDivider />
      <div class="space-y-2 text-sm">
        <div class="flex justify-between">
          <span>Ürünler ({{ cart.totalQuantity.value }}):</span>
          <AtomsBasePrice :amount="cart.subtotal.value" size="sm" />
        </div>
        <div class="flex justify-between">
          <span>Kargo:</span>
          <span>{{ finalShipping === 0 ? 'Ücretsiz' : `${finalShipping.toFixed(2).replace('.', ',')} TL` }}</span>
        </div>
        <div v-if="discountAmount > 0" class="flex justify-between text-[#007600] dark:text-emerald-400">
          <span>İndirim ({{ appliedPromo }}):</span>
          <span>-{{ discountAmount.toFixed(2).replace('.', ',') }} TL</span>
        </div>
      </div>
      <AtomsBaseDivider />
      <div class="flex items-center justify-between text-base font-bold">
        <span>Genel Toplam:</span>
        <AtomsBasePrice :amount="grandTotal" size="lg" />
      </div>
    </aside>

    <OrganismsAddressModal :open="showAddressModal" @close="showAddressModal = false" @save="handleSaveAddress" />
  </div>
</template>
