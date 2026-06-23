<template>
  <aside :class="[
      'fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col',
      isOpen ? 'translate-x-0' : '-translate-x-full'
  ]">
      <div class="h-16 flex items-center px-6 border-b border-slate-100">
          <span class="text-amber-500 text-2xl mr-2">⚡</span>
          <span class="text-lg font-bold text-slate-800 tracking-tight">Open Elektrik</span>
      </div>

      <nav class="flex-1 px-4 py-6 space-y-1 overflow-y-auto no-scrollbar">
          <RouterLink to="/" @click="$emit('closeSidebar')" class="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 hover:bg-slate-50 hover:text-slate-900" active-class="bg-amber-50 text-amber-600" exact-active-class="bg-amber-50 text-amber-600">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg> 
              Beranda
          </RouterLink>
          
          <RouterLink to="/katalog" @click="$emit('closeSidebar')" class="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 hover:bg-slate-50 hover:text-slate-900" active-class="bg-amber-50 text-amber-600">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg> 
              Katalog Produk
          </RouterLink>

          <RouterLink to="/kontak" @click="$emit('closeSidebar')" class="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 hover:bg-slate-50 hover:text-slate-900" active-class="bg-amber-50 text-amber-600">
              <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> 
              Hubungi Kami
          </RouterLink>
      </nav>

      <div class="p-4 border-t border-slate-100">
          <div class="flex items-center space-x-3 p-2 rounded-lg bg-slate-50">
              <div class="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-sm">A</div>
              <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-slate-900 truncate">Admin Toko</p>
                  <p class="text-xs text-slate-500 truncate">Sistem v1.0</p>
              </div>
          </div>
      </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
    isOpen: Boolean
})

defineEmits(['closeSidebar'])
</script>
