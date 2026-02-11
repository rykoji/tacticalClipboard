import { ref, computed } from 'vue'

const currentLocale = ref('pt')

const translations = {
  pt: {
    appTitle: 'Prancheta Tática',
    selectSport: 'Selecione uma modalidade para começar',
    searchSport: 'Buscar esporte...',
    noSportFound: 'Nenhum esporte encontrado.',
    futsal: 'Futsal',
    soccer: 'Futebol',
    volleyball: 'Vôlei',
    basketball: 'Basquete',
    move: 'Mover',
    draw: 'Desenhar',
    undo: 'Desfazer',
    clearDrawings: 'Limpar Desenhos',
    portrait: 'Retrato (Vertical)',
    landscape: 'Paisagem (Horizontal)',
    teamA: 'Time A',
    teamB: 'Time B',
    ball: 'Bola',
    remove: 'Remover',
    movePlayers: 'Mover Jogadores',
    drawTactics: 'Desenhar Tática',
    clearTeam: 'Limpar Time'
  },
  en: {
    appTitle: 'Tactical Clipboard',
    selectSport: 'Select a sport to start',
    searchSport: 'Search sport...',
    noSportFound: 'No sport found.',
    futsal: 'Futsal',
    soccer: 'Soccer',
    volleyball: 'Volleyball',
    basketball: 'Basketball',
    move: 'Move',
    draw: 'Draw',
    undo: 'Undo',
    clearDrawings: 'Clear Drawings',
    portrait: 'Portrait (Vertical)',
    landscape: 'Landscape (Horizontal)',
    teamA: 'Team A',
    teamB: 'Team B',
    ball: 'Ball',
    remove: 'Remove',
    movePlayers: 'Move Players',
    drawTactics: 'Draw Tactics',
    clearTeam: 'Clear Team'
  },
  es: {
    appTitle: 'Pizarra Táctica',
    selectSport: 'Selecciona un deporte para comenzar',
    searchSport: 'Buscar deporte...',
    noSportFound: 'Ningún deporte encontrado.',
    futsal: 'Futsal',
    soccer: 'Fútbol',
    volleyball: 'Voleibol',
    basketball: 'Baloncesto',
    move: 'Mover',
    draw: 'Dibujar',
    undo: 'Deshacer',
    clearDrawings: 'Borrar Dibujos',
    portrait: 'Retrato (Vertical)',
    landscape: 'Paisaje (Horizontal)',
    teamA: 'Equipo A',
    teamB: 'Equipo B',
    ball: 'Balón',
    remove: 'Eliminar',
    movePlayers: 'Mover Jugadores',
    drawTactics: 'Dibujar Táctica',
    clearTeam: 'Limpiar Equipo'
  }
}

const locales = [
  { code: 'pt', name: 'Português', flag: '🇧🇷', flagUrl: 'https://flagcdn.com/w40/br.png' },
  { code: 'en', name: 'English', flag: '🇺🇸', flagUrl: 'https://flagcdn.com/w40/us.png' },
  { code: 'es', name: 'Español', flag: '🇪🇸', flagUrl: 'https://flagcdn.com/w40/es.png' }
]

export function useI18n() {
  const setLocale = (locale) => {
    currentLocale.value = locale
    localStorage.setItem('locale', locale)
  }

  const initLocale = () => {
    const saved = localStorage.getItem('locale')
    if (saved && translations[saved]) {
      currentLocale.value = saved
    }
  }

  const t = (key) => {
    return translations[currentLocale.value]?.[key] || translations.pt[key] || key
  }

  const getSportName = (sportId) => {
    return t(sportId)
  }

  return {
    currentLocale,
    locales,
    setLocale,
    initLocale,
    t,
    getSportName
  }
}
