<template>
  <Layout>
      <div class="space-y-6">
          <div class="relative bg-slate-900 rounded-2xl p-8 md:p-12 overflow-hidden shadow-xl">
              <div class="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-amber-500 rounded-full opacity-20 blur-3xl"></div>
              <div class="relative z-10 max-w-2xl">
                  <span class="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-500 text-sm font-semibold mb-4 border border-amber-500/30">
                      Berstandar SNI ⚡
                  </span>
                  <h1 class="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                      Solusi Kelistrikan <br/><span class="text-amber-500">Aman & Terpercaya</span>
                  </h1>
                  <p class="text-slate-400 text-lg mb-8 max-w-lg">
                      Kami menyediakan berbagai macam komponen listrik untuk kebutuhan rumah tangga hingga instalasi proyek skala besar.
                  </p>
                  <router-link to="/katalog" class="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-slate-900 bg-amber-500 hover:bg-amber-400 transition-colors duration-200 shadow-lg shadow-amber-500/30">
                      Lihat Katalog Produk
                  </router-link>
              </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start space-x-4">
                  <div class="bg-blue-50 p-3 rounded-lg text-blue-600">
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div>
                      <h3 class="font-bold text-slate-800">Kualitas Terjamin</h3>
                      <p class="text-sm text-slate-500 mt-1">100% Produk Original & Bergaransi resmi.</p>
                  </div>
              </div>
              <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start space-x-4">
                  <div class="bg-green-50 p-3 rounded-lg text-green-600">
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div>
                      <h3 class="font-bold text-slate-800">Layanan Cepat</h3>
                      <p class="text-sm text-slate-500 mt-1">Pengiriman hari yang sama untuk area lokal.</p>
                  </div>
              </div>
              <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start space-x-4">
                  <div class="bg-purple-50 p-3 rounded-lg text-purple-600">
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                      <h3 class="font-bold text-slate-800">Harga Kompetitif</h3>
                      <p class="text-sm text-slate-500 mt-1">Harga grosir terbaik untuk teknisi & kontraktor.</p>
                  </div>
              </div>
          </div>
      </div>
  </Layout>
</template>

<script setup>
import Layout from '../components/Layout.vue'
</script>
