<template>
  <Layout>
      <div>
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                  <h2 class="text-2xl font-bold text-slate-900">Katalog Produk</h2>
                  <p class="text-slate-500 text-sm mt-1">Daftar harga alat kelistrikan terbaru</p>
              </div>
              <div class="relative w-full md:w-64">
                  <input type="text" placeholder="Cari produk..." class="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm">
                  <svg class="w-4 h-4 absolute left-3 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="item in products" :key="item.id" class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <div :class="['h-40 w-full bg-gradient-to-br flex items-center justify-center relative overflow-hidden', item.imgColor]">
                      <span class="text-white/50 font-bold text-4xl group-hover:scale-110 transition-transform duration-500">⚡</span>
                      <span v-if="item.badge" class="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-2.5 py-1 rounded shadow-sm">
                          {{ item.badge }}
                      </span>
                  </div>
                  <div class="p-5">
                      <h3 class="font-semibold text-slate-800 text-lg leading-tight mb-1 group-hover:text-amber-600 transition-colors">{{ item.name }}</h3>
                      <p class="text-xs text-slate-400 mb-4">Satuan: {{ item.unit }}</p>
                      <div class="flex items-center justify-between mt-auto">
                          <span class="font-bold text-amber-600 text-lg">{{ item.price }}</span>
                          <button class="bg-slate-50 hover:bg-amber-500 hover:text-white text-slate-600 p-2 rounded-lg transition-colors border border-slate-200 hover:border-amber-500">
                              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import Layout from '../components/Layout.vue'

const products = ref([
  { id: 1, name: 'Kabel NYM Supreme 2x1.5mm', price: 'Rp 350.000', unit: 'Roll (50m)', badge: 'Terlaris', imgColor: 'from-slate-700 to-slate-900' },
  { id: 2, name: 'Lampu LED Philips 12 Watt', price: 'Rp 45.000', unit: 'Pcs', badge: 'Promo', imgColor: 'from-blue-500 to-cyan-500' },
  { id: 3, name: 'Stop Kontak Broco 4 Lubang', price: 'Rp 55.000', unit: 'Pcs', badge: null, imgColor: 'from-amber-400 to-orange-500' },
  { id: 4, name: 'MCB Schneider Domae 6A', price: 'Rp 65.000', unit: 'Pcs', badge: 'SNI', imgColor: 'from-green-500 to-emerald-600' },
  { id: 5, name: 'Saklar Ganda Panasonic', price: 'Rp 35.000', unit: 'Pcs', badge: null, imgColor: 'from-purple-500 to-indigo-500' },
  { id: 6, name: 'Pipa Conduit Clipsal 20mm', price: 'Rp 15.000', unit: 'Batang', badge: null, imgColor: 'from-slate-400 to-slate-500' },
])
</script>