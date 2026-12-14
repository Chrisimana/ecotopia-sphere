<template>
  <div class="bg-white">
    <HeroSectionSmartAction />
    <ShareActionSection @submit="handleSubmit" @popup-closed="startHighlightTimer" />
    <SharedActionsSection :actions="actions" :highlight-id="highlightId" />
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

// ID aksi yang baru ditambahkan, untuk diberi highlight sementara
const highlightId = ref(null)
let highlightTimer = null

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

// Mulai hitung mundur highlight setelah pengguna menutup popup sukses
const startHighlightTimer = () => {
  clearTimeout(highlightTimer)
  highlightTimer = setTimeout(() => {
    highlightId.value = null
  }, 5000)
}

// Handler untuk menambah aksi baru
const handleSubmit = (data) => {
  const newAction = {
    ...data,
    id: Date.now(), // ID unik berdasarkan timestamp
    timestamp: new Date().toISOString() // Waktu submit
  }

  // Tambahkan ke array actions
  actions.value.unshift(newAction)

  // Tandai kartu aksi baru (highlight hilang beberapa detik setelah popup ditutup)
  clearTimeout(highlightTimer)
  highlightId.value = newAction.id

  // Simpan ke localStorage
  try {
    localStorage.setItem('smartActions', JSON.stringify(actions.value))
  } catch (error) {
    // localStorage penuh atau diblokir, data tetap tampil selama halaman terbuka
  }
}
</script>