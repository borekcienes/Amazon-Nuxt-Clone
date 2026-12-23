import { reactive } from 'vue'
import type { ValidationRule } from '~/types'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useFormValidation<T extends Record<string, string>>(rules: Record<keyof T, ValidationRule>) {
  const errors = reactive<Record<string, string>>({})

  function validateField(field: keyof T, value: string): boolean {
    const rule = rules[field]
    const trimmed = value.trim()
    errors[String(field)] = ''

    if (!rule) return true

    if (rule.required && !trimmed) {
      errors[String(field)] = rule.message ?? 'Bu alan zorunludur.'
      return false
    }
    if (rule.minLength && trimmed.length < rule.minLength) {
      errors[String(field)] = rule.message ?? `En az ${rule.minLength} karakter girmelisiniz.`
      return false
    }
    if (rule.maxLength && trimmed.length > rule.maxLength) {
      errors[String(field)] = rule.message ?? `En fazla ${rule.maxLength} karakter girebilirsiniz.`
      return false
    }
    if (rule.email && trimmed && !EMAIL_REGEX.test(trimmed)) {
      errors[String(field)] = rule.message ?? 'Geçerli bir e-posta adresi girin.'
      return false
    }
    if (rule.pattern && trimmed && !rule.pattern.test(trimmed)) {
      errors[String(field)] = rule.message ?? 'Girilen değer geçerli biçimde değil.'
      return false
    }
    return true
  }

  function validateAll(values: T): boolean {
    let valid = true
    const keys = Object.keys(rules) as Array<keyof T>
    for (const key of keys) {
      const ok = validateField(key, values[key] ?? '')
      if (!ok) valid = false
    }
    return valid
  }

  function clearErrors(): void {
    for (const key of Object.keys(errors)) {
      errors[key] = ''
    }
  }

  return {
    errors,
    validateField,
    validateAll,
    clearErrors
  }
}
