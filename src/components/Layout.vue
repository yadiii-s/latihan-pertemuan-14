<template>
  <div class="h-screen flex overflow-hidden bg-slate-50 font-sans">
      
      <transition name="fade">
          <div v-if="isSidebarOpen" @click="closeSidebar" class="fixed inset-0 z-20 bg-slate-900/50 backdrop-blur-sm md:hidden"></div>
      </transition>

      <Sidebar :isOpen="isSidebarOpen" @closeSidebar="closeSidebar" />

      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
          
          <Header @toggleSidebar="toggleSidebar" />

          <main class="flex-1 relative overflow-y-auto bg-slate-50 p-4 sm:p-6 md:p-8">
              <slot />
          </main>
      </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'

const isSidebarOpen = ref(false)

const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
}

const closeSidebar = () => {
    isSidebarOpen.value = false
}
</script>
