<script setup lang="ts">
import {
  Search,
  ShoppingCart,
  MapPin,
  Menu,
  X,
  Heart,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Truck,
  ShieldCheck,
  RotateCcw,
  Star,
  Check,
  AlertCircle,
  Info,
  Sun,
  Moon,
  Trash2,
  Plus,
  Minus,
  User,
  Package,
  SlidersHorizontal,
  Sparkles,
  Clock
} from 'lucide-vue-next'
import type { Component } from 'vue'

interface Props {
  name:
    | 'search'
    | 'cart'
    | 'pin'
    | 'menu'
    | 'close'
    | 'heart'
    | 'chevron-right'
    | 'chevron-left'
    | 'chevron-down'
    | 'truck'
    | 'shield'
    | 'return'
    | 'star'
    | 'check'
    | 'alert'
    | 'info'
    | 'sun'
    | 'moon'
    | 'trash'
    | 'plus'
    | 'minus'
    | 'user'
    | 'package'
    | 'filter'
    | 'sparkles'
    | 'clock'
  size?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 18
})

const iconMap: Record<Props['name'], Component> = {
  search: Search,
  cart: ShoppingCart,
  pin: MapPin,
  menu: Menu,
  close: X,
  heart: Heart,
  'chevron-right': ChevronRight,
  'chevron-left': ChevronLeft,
  'chevron-down': ChevronDown,
  truck: Truck,
  shield: ShieldCheck,
  return: RotateCcw,
  star: Star,
  check: Check,
  alert: AlertCircle,
  info: Info,
  sun: Sun,
  moon: Moon,
  trash: Trash2,
  plus: Plus,
  minus: Minus,
  user: User,
  package: Package,
  filter: SlidersHorizontal,
  sparkles: Sparkles,
  clock: Clock
}

const currentIcon = computed<Component>(() => iconMap[props.name])
</script>

<template>
  <component :is="currentIcon" :size="size" aria-hidden="true" />
</template>
