// Daftar kategori aksi: value disimpan di data, label ditampilkan ke pengguna
export const categoryOptions = [
  { value: 'Energi', label: 'Hemat Energi' },
  { value: 'Air', label: 'Hemat Air' },
  { value: 'Sampah', label: 'Kelola Sampah' },
  { value: 'Transportasi', label: 'Transportasi Ramah' },
  { value: 'Lainnya', label: 'Lainnya' }
]

// Ambil label tampilan dari value kategori (data lama tanpa padanan ditampilkan apa adanya)
export const getCategoryLabel = (value) => {
  const option = categoryOptions.find(opt => opt.value === value)
  return option ? option.label : value
}
