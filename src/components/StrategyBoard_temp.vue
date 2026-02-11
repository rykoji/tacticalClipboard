<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { Trash2, Pen, Move, Eraser, UserPlus, Circle, Undo, Smartphone, Monitor } from 'lucide-vue-next'
import Fields from './Fields.vue'
import DraggablePlayer from './DraggablePlayer.vue'
import { useI18n } from '../composables/useI18n'
import { SPORT_CONFIG, DRAWING_COLORS } from '../config/sportFormations'

const { t } = useI18n()

const props = defineProps({
  sport: {
    type: String,
    required: true
  }
})

const players = ref([])
const mode = ref('move')
const color = ref('#000000')
const strokes = ref([])
const currentStroke = ref([])
const orientation = ref('landscape')
const selectedFormation = ref('')

const boardRef = ref(null)
const canvasRef = ref(null)

const getMaxPlayers = () => SPORT_CONFIG[props.sport]?.maxPlayers || 5

const getAvailableFormations = () => {
  const config = SPORT_CONFIG[props.sport]
  return config ? Object.keys(config.formations) : []
}

const getFormation = (team, orient = orientation.value) => {
  const config = SPORT_CONFIG[props.sport]
  if (!config) return []
  const formationKey = selectedFormation.value || config.defaultFormation
  const formation = config.formations[formationKey]
  return formation?.[orient]?.[team] || []
}

const createTeamPlayers = (formation, team) => {
  return formation.map((pos, i) => ({
    id: `${team}-${i + 1}`,
    x: pos.x,
    y: pos.y,
    team,
    label: pos.label
  }))
}

const applyFormation = (formationKey) => {
  selectedFormation.value = formationKey
  const config = SPORT_CONFIG[props.sport]
  if (!config) return
  
  const formation = config.formations[formationKey]
  if (!formation) return
  
  const formationA = formation[orientation.value]?.A || []
  const formationB = formation[orientation.value]?.B || []
  
  players.value = [
    { id: 'ball', x: 50, y: 50, team: 'ball' },
    ...createTeamPlayers(formationA, 'A'),
    ...createTeamPlayers(formationB, 'B')
  ]
}

const initPlayers = () => {
  const config = SPORT_CONFIG[props.sport]
  if (!config) return
  
  selectedFormation.value = config.defaultFormation
  applyFormation(config.defaultFormation)
  strokes.value = []
}

const repositionPlayers = () => {
  const formationA = getFormation('A')
  const formationB = getFormation('B')
  
  players.value.forEach(player => {
    if (player.team === 'ball') return
    
    const formation = player.team === 'A' ? formationA : formationB
    const index = parseInt(player.id.split('-')[1]) - 1
    
    if (formation[index]) {
      player.x = formation[index].x
      player.y = formation[index].y
      player.label = formation[index].label
    }
  })
}

watch(() => props.sport, initPlayers, { immediate: true })
watch(orientation, repositionPlayers)

const canAddPlayer = (team) => {
  if (team === 'ball') return true
  return players.value.filter(p => p.team === team).length < getMaxPlayers()
}

const addPlayer = (team) => {
  if (!canAddPlayer(team)) return
  
  players.value.push({
    id: Math.random().toString(36).substr(2, 9),
    x: 50,
    y: 50,
    team,
    label: team === 'ball' ? '' : String(players.value.filter(p => p.team === team).length + 1)
  })
}

const removePlayer = (id) => {
  players.value = players.value.filter(p => p.id !== id)
}

const clearTeam = (team) => {
  players.value = players.value.filter(p => p.team !== team)
}

const updatePlayerPosition = (id, x, y) => {
  const player = players.value.find(p => p.id === id)
  if (player) {
    player.x = x
    player.y = y
  }
}

const redraw = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  strokes.value.forEach(stroke => {
    if (stroke.points.length < 2) return
    ctx.beginPath()
    ctx.strokeStyle = stroke.color
    ctx.lineWidth = stroke.width
    ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
    stroke.points.slice(1).forEach(pt => ctx.lineTo(pt.x, pt.y))
    ctx.stroke()
  })

  if (currentStroke.value.length > 1) {
    ctx.beginPath()
    ctx.strokeStyle = color.value
    ctx.lineWidth = 3
    ctx.moveTo(currentStroke.value[0].x, currentStroke.value[0].y)
    currentStroke.value.slice(1).forEach(pt => ctx.lineTo(pt.x, pt.y))
    ctx.stroke()
  }
}

watch([strokes, currentStroke], redraw, { deep: true })

const resizeCanvas = () => {
  const board = boardRef.value
  const canvas = canvasRef.value
  if (!board || !canvas) return
  
  canvas.width = board.offsetWidth
  canvas.height = board.offsetHeight
  redraw()
}

onMounted(() => {
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas)
})

const handlePointerDown = (e) => {
  if (mode.value !== 'draw') return
  const canvas = canvasRef.value
  if (!canvas) return
  
  const rect = canvas.getBoundingClientRect()
  currentStroke.value = [{ x: e.clientX - rect.left, y: e.clientY - rect.top }]
  e.target.setPointerCapture(e.pointerId)
}

const handlePointerMove = (e) => {
  if (mode.value !== 'draw' || !currentStroke.value.length) return
  const canvas = canvasRef.value
  if (!canvas) return
  
  const rect = canvas.getBoundingClientRect()
  currentStroke.value.push({ x: e.clientX - rect.left, y: e.clientY - rect.top })
}

const handlePointerUp = (e) => {
  if (mode.value !== 'draw' || !currentStroke.value.length) return
  
  strokes.value.push({ points: [...currentStroke.value], color: color.value, width: 3 })
  currentStroke.value = []
  e.target.releasePointerCapture(e.pointerId)
}

const undoLastStroke = () => strokes.value.pop()
const clearStrokes = () => { strokes.value = [] }
