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
import { ref, onMounted } from 'vue'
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
</script>