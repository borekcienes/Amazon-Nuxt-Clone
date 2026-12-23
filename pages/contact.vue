<script setup lang="ts">
const toast = useToast()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const sent = ref(false)

const { errors, validateAll, clearErrors } = useFormValidation({
  name: { required: true, minLength: 3, message: 'Ad soyad en az 3 karakter olmalıdır.' },
  email: { required: true, email: true, message: 'Geçerli bir e-posta adresi girin.' },
  subject: { required: true, minLength: 3, message: 'Konu en az 3 karakter olmalıdır.' },
  message: { required: true, minLength: 10, message: 'Mesajınız en az 10 karakter olmalıdır.' }
})

function onSubmit(): void {
  if (!validateAll({ name: form.name, email: form.email, subject: form.subject, message: form.message })) return
  sent.value = true
  clearErrors()
  toast.show('Mesajınız alındı. Teşekkür ederiz.', 'success')
}

useSeoMeta({
  title: 'İletişim — Amazon.com.tr Klon',
  description: 'Amazon.com.tr klon projesi hakkında sorularınız ve geri bildirimleriniz için iletişim formu.',
  ogTitle: 'İletişim — Amazon.com.tr Klon',
  ogDescription: 'Amazon.com.tr klon projesi hakkında sorularınız ve geri bildirimleriniz için iletişim formu.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-8">
    <div class="rounded-xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
      <h1 class="text-2xl font-extrabold mb-1">Bize Ulaşın</h1>
      <p class="text-sm text-[#565959] dark:text-slate-400 mb-5">Sorularınız veya geri bildirimleriniz için aşağıdaki formu doldurabilirsiniz.</p>

      <div v-if="sent" class="rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700 p-5 text-sm">
        <p class="font-bold text-emerald-800 dark:text-emerald-200">Mesajınız başarıyla iletildi!</p>
        <p class="text-emerald-700 dark:text-emerald-300 mt-1">Bu bir demo uygulaması olduğu için gerçek bir e-posta gönderilmemiştir.</p>
        <AtomsBaseButton variant="outline" size="sm" class="mt-3" @click="sent = false">Yeni Mesaj Gönder</AtomsBaseButton>
      </div>

      <form v-else class="space-y-3" @submit.prevent="onSubmit">
        <MoleculesFormField id="c-name" v-model="form.name" label="Ad Soyad" required :error="errors.name" />
        <MoleculesFormField id="c-email" v-model="form.email" label="E-posta" type="email" required :error="errors.email" />
        <MoleculesFormField id="c-subject" v-model="form.subject" label="Konu" required :error="errors.subject" />
        <div>
          <AtomsBaseLabel for-id="c-message" required>Mesajınız</AtomsBaseLabel>
          <AtomsBaseTextarea id="c-message" v-model="form.message" :rows="5" :has-error="Boolean(errors.message)" placeholder="Detayları yazın..." />
          <p v-if="errors.message" class="text-xs text-[#CC0C39] mt-1">{{ errors.message }}</p>
        </div>
        <AtomsBaseButton type="submit" variant="primary" size="lg">Gönder</AtomsBaseButton>
      </form>
    </div>
  </div>
</template>
