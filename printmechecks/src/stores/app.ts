import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { CheckData } from '../utilities'

export const useAppStore = defineStore('useAppStore', () => {
  const check = ref<CheckData | null>(null)

  return { check }
})
