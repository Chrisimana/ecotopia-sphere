<template>
  <div class="bg-white">
    <HeroSectionSmartAction />
    <ShareActionSection @submit="handleSubmit" />
    <SharedActionsSection :actions="actions" />
    <CtaSectionSmartAction />
  </div>
</template>

<script setup>
// Import komponen-komponen section untuk halaman Smart Action
import { ref, onMounted, onUnmounted } from 'vue'
import HeroSectionSmartAction from '../components/smart-action/HeroSectionSmartAction.vue'
import ShareActionSection from '../components/smart-action/ShareActionSection.vue'
import SharedActionsSection from '../components/smart-action/SharedActionsSection.vue'
import CtaSectionSmartAction from '../components/smart-action/CtaSectionSmartAction.vue'

// State untuk menyimpan daftar aksi
const actions = ref([])

// Load data dari localStorage saat komponen dimuat
onMounted(() => {
  try {
    const savedActions = localStorage.getItem('smartActions')
    if (savedActions) {
      const parsed = JSON.parse(savedActions)
      actions.value = Array.isArray(parsed) ? parsed : []
    }
  } catch (error) {
    // Data rusak atau localStorage diblokir, mulai dengan daftar kosong
    actions.value = []
  }
})

// Handler untuk menambah aksi baru
const handleSubmit = (data) => {
  const newAction = {
    ...data,
    id: Date.now(), // ID unik berdasarkan timestamp
    timestamp: new Date().toISOString() // Waktu submit
  }

  // Tambahkan ke array actions
  actions.value.unshift(newAction)

  // Simpan ke localStorage
  try {
    localStorage.setItem('smartActions', JSON.stringify(actions.value))
  } catch (error) {
    // localStorage penuh atau diblokir, data tetap tampil selama halaman terbuka
  }
}

// Fitur Hapus Untuk Developer (tekan 'd' 3x dalam 1 detik)
let dCount = 0 // Counter untuk tombol 'd'
let timeoutId = null // Timeout reset counter

const handleKeydown = (e) => {
  // Abaikan saat pengguna sedang mengetik di form
  const target = e.target
  if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
    return
  }

  if (e.key === 'd' || e.key === 'D') {
    dCount++

    // Reset counter setelah 1 detik tidak ada input
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => {
      dCount = 0
    }, 1000)

    // Jika 'd' ditekan 3x dalam 1 detik
    if (dCount === 3) {

      // Hapus semua data dari localStorage dan state
      localStorage.removeItem('smartActions')
      actions.value = []
      alert('🗑️ Semua data aksi berhasil dihapus!')

      // Reset counter dan cleanup
      dCount = 0
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }
}

// Tambah event listener untuk keyboard
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

// Cleanup event listener saat komponen di-unmount
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (timeoutId) {
    clearTimeout(timeoutId)
  }
})
</script>