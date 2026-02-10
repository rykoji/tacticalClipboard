<script setup>
import { ref, onMounted } from 'vue'
import { ChevronLeft, Sun, Moon } from 'lucide-vue-next'
import SportSelector from './components/SportSelector.vue'
import StrategyBoard from './components/StrategyBoard.vue'
import { useTheme } from './composables/useTheme'
import { useI18n } from './composables/useI18n'

const { isDark, toggleTheme, initTheme } = useTheme()
const { currentLocale, locales, setLocale, initLocale, t, getSportName } = useI18n()

const selectedSport = ref(null)

const handleSelectSport = (sport) => {
  selectedSport.value = sport
}

const goBack = () => {
  selectedSport.value = null
}

onMounted(() => {
  initTheme()
  initLocale()
})
</script>

<template>
  <SportSelector v-if="!selectedSport" @select="handleSelectSport" />
  
  <div v-else class="h-screen flex flex-col bg-white dark:bg-slate-900">
    <div class="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-2 py-2 flex items-center justify-between z-20 shadow-sm">
      <div class="flex items-center gap-5">
        <button 
          @click="goBack"
          class="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 transition-colors"
        >
          <ChevronLeft :size="24" />
        </button>
        <h1 class="text-xl font-bold text-slate-800 dark:text-white capitalize">
          {{ getSportName(selectedSport) }}
        </h1>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex gap-2 bg-slate-100 dark:bg-slate-700 rounded-xl p-1.5">
          <button
            v-for="locale in locales"
            :key="locale.code"
            @click="setLocale(locale.code)"
            :class="[
              'p-1 rounded-md transition-all overflow-hidden',
              currentLocale === locale.code ? 'bg-white dark:bg-slate-600 ring-2 ring-blue-500 shadow-sm' : 'opacity-70 hover:opacity-100'
            ]"
            :title="locale.name"
          >
            <img 
              :src="locale.flagUrl" 
              :alt="locale.name"
              class="w-6 h-4 object-cover rounded-sm"
            />
          </button>
        </div>
        <button
          @click="toggleTheme"
          class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          :title="isDark ? 'Light Mode' : 'Dark Mode'"
        >
          <Sun v-if="isDark" :size="20" />
          <Moon v-else :size="20" />
        </button>
        
        <div class="text-sm font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
          {{ t('appTitle') }}
        </div>
      </div>
    </div>
    <div class="flex-1 overflow-hidden">
      <StrategyBoard :sport="selectedSport" />
    </div>
  </div>
</template>
