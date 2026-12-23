<script setup lang="ts">
import type { Address } from '~/types'

interface Props {
  open: boolean
  editing?: Address | null
}

const props = withDefaults(defineProps<Props>(), {
  editing: null
})

const emit = defineEmits<{
  close: []
  save: [payload: Omit<Address, 'id' | 'userId'> & { id?: string }]
}>()

const form = reactive({
  label: '',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  streetAddress: '',
  postalCode: '',
  isDefault: false
})

const { errors, validateAll, clearErrors } = useFormValidation({
  label: { required: true, minLength: 2, message: 'Adres başlığı girin (ör. Ev, İş).' },
  fullName: { required: true, minLength: 3, message: 'Ad soyad en az 3 karakter olmalı.' },
  phone: { required: true, minLength: 10, message: 'Geçerli bir telefon numarası girin.' },
  city: { required: true, message: 'İl bilgisi zorunludur.' },
  district: { required: true, message: 'İlçe bilgisi zorunludur.' },
  streetAddress: { required: true, minLength: 8, message: 'Açık adres en az 8 karakter olmalı.' },
  postalCode: { required: true, pattern: /^\d{5}$/, message: 'Posta kodu 5 haneli olmalıdır.' }
})

watch(
  () => props.editing,
  (addr) => {
    clearErrors()
    if (addr) {
      form.label = addr.label
      form.fullName = addr.fullName
      form.phone = addr.phone
      form.city = addr.city
      form.district = addr.district
      form.streetAddress = addr.streetAddress
      form.postalCode = addr.postalCode
      form.isDefault = addr.isDefault
    } else {
      form.label = 'Ev'
      form.fullName = ''
      form.phone = ''
      form.city = 'Kocaeli'
      form.district = ''
      form.streetAddress = ''
      form.postalCode = '41050'
      form.isDefault = false
    }
  },
  { immediate: true }
)

function onSubmit(): void {
  const ok = validateAll({
    label: form.label,
    fullName: form.fullName,
    phone: form.phone,
    city: form.city,
    district: form.district,
    streetAddress: form.streetAddress,
    postalCode: form.postalCode
  })
  if (!ok) return
  emit('save', {
    id: props.editing?.id,
    label: form.label.trim(),
    fullName: form.fullName.trim(),
    phone: form.phone.trim(),
    city: form.city.trim(),
    district: form.district.trim(),
    streetAddress: form.streetAddress.trim(),
    postalCode: form.postalCode.trim(),
    isDefault: form.isDefault
  })
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="emit('close')" />
      <form class="relative w-full max-w-lg rounded-lg bg-white dark:bg-slate-900 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col" @submit.prevent="onSubmit">
        <div class="flex items-center justify-between px-5 py-3 bg-[#F0F2F2] dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
          <h2 class="text-sm font-bold">{{ editing ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}</h2>
          <button type="button" aria-label="Kapat" @click="emit('close')">
            <AtomsBaseIcon name="close" :size="18" />
          </button>
        </div>
        <div class="p-5 overflow-y-auto">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <MoleculesFormField id="addr-label" v-model="form.label" label="Adres Başlığı" required :error="errors.label" />
            <MoleculesFormField id="addr-name" v-model="form.fullName" label="Ad Soyad" required :error="errors.fullName" />
            <MoleculesFormField id="addr-phone" v-model="form.phone" label="Telefon" type="tel" required :error="errors.phone" />
            <MoleculesFormField id="addr-postal" v-model="form.postalCode" label="Posta Kodu" required :error="errors.postalCode" />
            <MoleculesFormField id="addr-city" v-model="form.city" label="İl" required :error="errors.city" />
            <MoleculesFormField id="addr-district" v-model="form.district" label="İlçe" required :error="errors.district" />
          </div>
          <MoleculesFormField id="addr-street" v-model="form.streetAddress" label="Açık Adres" required :error="errors.streetAddress" />
          <AtomsBaseCheckbox v-model="form.isDefault" label="Varsayılan teslimat adresim yap" />
        </div>
        <div class="px-5 py-3 border-t border-gray-200 dark:border-slate-700 flex justify-end gap-2 bg-gray-50 dark:bg-slate-800">
          <AtomsBaseButton variant="outline" @click="emit('close')">Vazgeç</AtomsBaseButton>
          <AtomsBaseButton type="submit" variant="primary">Adresi Kaydet</AtomsBaseButton>
        </div>
      </form>
    </div>
  </Teleport>
</template>
