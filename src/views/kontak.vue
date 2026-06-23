<template>
  <Layout>
      <div class="max-w-4xl mx-auto">
          <div class="text-center mb-10">
              <h2 class="text-3xl font-bold text-slate-900">Hubungi Kami</h2>
              <p class="text-slate-500 mt-2">Punya pertanyaan seputar instalasi atau permintaan harga grosir? Tim kami siap membantu.</p>
          </div>

          <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row">
              <div class="bg-slate-900 text-white p-8 md:w-2/5 flex flex-col justify-between relative overflow-hidden">
                  <div class="absolute top-0 right-0 w-32 h-32 bg-amber-500 rounded-full opacity-10 blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
                  <div class="relative z-10">
                      <h3 class="text-xl font-semibold mb-6">Informasi Kontak</h3>
                      <div class="space-y-6">
                          <div>
                              <p class="text-sm font-medium text-slate-300">Alamat Toko</p>
                              <p class="text-base mt-1">Jl. Cihanjuang No. 10<br/>Bandung, Jawa Barat</p>
                          </div>
                          <div>
                              <p class="text-sm font-medium text-slate-300">Telepon / WhatsApp</p>
                              <p class="text-base mt-1">0812-1436-4692</p>
                          </div>
                          <div>
                              <p class="text-sm font-medium text-slate-300">Email</p>
                              <p class="text-base mt-1">support@elektrik.com</p>
                          </div>
                      </div>
                  </div>
              </div>

              <div class="p-8 md:w-3/5">
                  <form class="space-y-4" @submit.prevent>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                              <label class="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                              <input type="text" class="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 bg-slate-50 focus:bg-white" placeholder="Budi Santoso">
                          </div>
                          <div>
                              <label class="block text-sm font-medium text-slate-700 mb-1">Email</label>
                              <input type="email" class="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 bg-slate-50 focus:bg-white" placeholder="budi@email.com">
                          </div>
                      </div>
                      <div>
                          <label class="block text-sm font-medium text-slate-700 mb-1">Subjek</label>
                          <input type="text" class="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 bg-slate-50 focus:bg-white" placeholder="Permintaan Penawaran Harga">
                      </div>
                      <div>
                          <label class="block text-sm font-medium text-slate-700 mb-1">Pesan</label>
                          <textarea rows="4" class="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-500 bg-slate-50 focus:bg-white resize-none" placeholder="Tulis pesan Anda..."></textarea>
                      </div>
                      <button type="button" class="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors">
                          Kirim Pesan
                      </button>
                  </form>
              </div>
          </div>
      </div>
  </Layout>
</template>

<script setup>
import Layout from '../components/Layout.vue'
</script>
