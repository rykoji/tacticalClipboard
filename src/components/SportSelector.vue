<script setup>
import { ref, computed, onMounted } from 'vue'
import { Trophy, CircleDashed, Users, Dribbble, Search, ChevronRight, Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme'
import { useI18n } from '../composables/useI18n'

const emit = defineEmits(['select'])

const { isDark, toggleTheme, initTheme } = useTheme()
const { currentLocale, locales, setLocale, initLocale, t, getSportName } = useI18n()

const searchQuery = ref('')

const sports = [
  { id: 'futsal', icon: CircleDashed, color: 'bg-blue-500' },
  { id: 'soccer', icon: Trophy, color: 'bg-green-600' },
  { id: 'volleyball', icon: Users, color: 'bg-orange-400' },
  { id: 'basketball', icon: Dribbble, color: 'bg-orange-600' },
]

const filteredSports = computed(() => {
  return sports.filter(sport => 
    getSportName(sport.id).toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

onMounted(() => {
  initTheme()
  initLocale()
})

const selectSport = (sportId) => {
  emit('select', sportId)
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col p-2">
    <div class="flex justify-end items-center gap-4 mb-6">
      <div class="flex gap-2 bg-white dark:bg-slate-800 rounded-xl p-2 shadow-sm">
        <button
          v-for="locale in locales"
          :key="locale.code"
          @click="setLocale(locale.code)"
          :class="[
            'p-1 rounded-lg transition-all overflow-hidden',
            currentLocale === locale.code ? 'bg-slate-200 dark:bg-slate-600 ring-2 ring-blue-500' : 'opacity-70 hover:opacity-100'
          ]"
          :title="locale.name"
        >
          <img 
            :src="locale.flagUrl" 
            :alt="locale.name"
            class="w-7 h-5 object-cover rounded-sm"
          />
        </button>
      </div>
      <button
        @click="toggleTheme"
        class="p-2.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
        :title="isDark ? 'Light Mode' : 'Dark Mode'"
      >
        <Sun v-if="isDark" :size="20" />
        <Moon v-else :size="20" />
      </button>
    </div>

    <div class="flex-1 flex flex-col items-center pt-8">
      <div class="max-w-md w-full flex flex-col gap-8">
        <div class="text-center">
          <h1 class="text-3xl font-bold text-slate-900 dark:text-white mb-3">
            {{ t('appTitle') }}
          </h1>
          <p class="text-slate-500 dark:text-slate-400">
            {{ t('selectSport') }}
          </p>
        </div>

        <div class="relative flex items-center">
          <Search class="absolute left-4 h-5 w-5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            class="block w-full py-4 border border-slate-200 dark:border-slate-700 rounded-2xl leading-5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow shadow-sm"
            style="padding-left: 48px; padding-right: 20px;"
            :placeholder="t('searchSport')"
            v-model="searchQuery"
          />
        </div>

        <div class="flex flex-col gap-4">
          <template v-if="filteredSports.length > 0">
            <button
              v-for="sport in filteredSports"
              :key="sport.id"
              @click="selectSport(sport.id)"
              class="w-full bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 flex items-center justify-between group hover:scale-[1.02] active:scale-[0.98]"
            >
              <div class="flex items-center gap-5">
                <div :class="['w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm', sport.color]">
                  <component :is="sport.icon" :size="22" />
                </div>
                <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {{ getSportName(sport.id) }}
                </h3>
              </div>
              <ChevronRight class="text-slate-300 dark:text-slate-500 group-hover:text-blue-500 transition-colors" />
            </button>
          </template>
          <div v-else class="text-center py-12 text-slate-500 dark:text-slate-400">
            {{ t('noSportFound') }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
