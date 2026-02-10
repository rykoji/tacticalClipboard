<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { Trash2, Pen, Move, Eraser, UserPlus, Circle, Undo, Smartphone, Monitor } from 'lucide-vue-next'
import Fields from './Fields.vue'
import DraggablePlayer from './DraggablePlayer.vue'
import { useI18n } from '../composables/useI18n'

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
const orientation = ref('portrait')

const boardRef = ref(null)
const canvasRef = ref(null)

const DRAWING_COLORS = [
  '#000000',
  '#ef4444',
  '#3b82f6',
  '#eab308',
  '#ffffff',
]

const SPORT_CONFIG = {
  futsal: { 
    maxPlayers: 5,
    formations: {
      portrait: {
        A: [
          { x: 50, y: 90, label: 'GK' },
          { x: 25, y: 75, label: '2' },
          { x: 75, y: 75, label: '3' },
          { x: 35, y: 60, label: '4' },
          { x: 65, y: 60, label: '5' }
        ],
        B: [
          { x: 50, y: 10, label: 'GK' },
          { x: 25, y: 25, label: '2' },
          { x: 75, y: 25, label: '3' },
          { x: 35, y: 40, label: '4' },
          { x: 65, y: 40, label: '5' }
        ]
      },
      landscape: {
        A: [
          { x: 8, y: 50, label: 'GK' },
          { x: 22, y: 25, label: '2' },
          { x: 22, y: 75, label: '3' },
          { x: 38, y: 35, label: '4' },
          { x: 38, y: 65, label: '5' }
        ],
        B: [
          { x: 92, y: 50, label: 'GK' },
          { x: 78, y: 25, label: '2' },
          { x: 78, y: 75, label: '3' },
          { x: 62, y: 35, label: '4' },
          { x: 62, y: 65, label: '5' }
        ]
      }
    }
  },
  soccer: { 
    maxPlayers: 11,
    formations: {
      portrait: {
        A: [
          { x: 50, y: 95, label: 'GK' },
          { x: 20, y: 80, label: '2' },
          { x: 40, y: 82, label: '3' },
          { x: 60, y: 82, label: '4' },
          { x: 80, y: 80, label: '5' },
          { x: 25, y: 65, label: '6' },
          { x: 50, y: 68, label: '7' },
          { x: 75, y: 65, label: '8' },
          { x: 30, y: 52, label: '9' },
          { x: 50, y: 50, label: '10' },
          { x: 70, y: 52, label: '11' }
        ],
        B: [
          { x: 50, y: 5, label: 'GK' },
          { x: 20, y: 20, label: '2' },
          { x: 40, y: 18, label: '3' },
          { x: 60, y: 18, label: '4' },
          { x: 80, y: 20, label: '5' },
          { x: 25, y: 35, label: '6' },
          { x: 50, y: 32, label: '7' },
          { x: 75, y: 35, label: '8' },
          { x: 30, y: 48, label: '9' },
          { x: 50, y: 50, label: '10' },
          { x: 70, y: 48, label: '11' }
        ]
      },
      landscape: {
        A: [
          { x: 5, y: 50, label: 'GK' },
          { x: 18, y: 15, label: '2' },
          { x: 18, y: 38, label: '3' },
          { x: 18, y: 62, label: '4' },
          { x: 18, y: 85, label: '5' },
          { x: 32, y: 25, label: '6' },
          { x: 32, y: 50, label: '7' },
          { x: 32, y: 75, label: '8' },
          { x: 45, y: 30, label: '9' },
          { x: 45, y: 50, label: '10' },
          { x: 45, y: 70, label: '11' }
        ],
        B: [
          { x: 95, y: 50, label: 'GK' },
          { x: 82, y: 15, label: '2' },
          { x: 82, y: 38, label: '3' },
          { x: 82, y: 62, label: '4' },
          { x: 82, y: 85, label: '5' },
          { x: 68, y: 25, label: '6' },
          { x: 68, y: 50, label: '7' },
          { x: 68, y: 75, label: '8' },
          { x: 55, y: 30, label: '9' },
          { x: 55, y: 50, label: '10' },
          { x: 55, y: 70, label: '11' }
        ]
      }
    }
  },
  volleyball: { 
    maxPlayers: 6,
    formations: {
      portrait: {
        A: [
          { x: 25, y: 85, label: '1' },
          { x: 50, y: 85, label: '2' },
          { x: 75, y: 85, label: '3' },
          { x: 25, y: 70, label: '4' },
          { x: 50, y: 70, label: '5' },
          { x: 75, y: 70, label: '6' }
        ],
        B: [
          { x: 25, y: 15, label: '1' },
          { x: 50, y: 15, label: '2' },
          { x: 75, y: 15, label: '3' },
          { x: 25, y: 30, label: '4' },
          { x: 50, y: 30, label: '5' },
          { x: 75, y: 30, label: '6' }
        ]
      },
      landscape: {
        A: [
          { x: 15, y: 25, label: '1' },
          { x: 15, y: 50, label: '2' },
          { x: 15, y: 75, label: '3' },
          { x: 30, y: 25, label: '4' },
          { x: 30, y: 50, label: '5' },
          { x: 30, y: 75, label: '6' }
        ],
        B: [
          { x: 85, y: 25, label: '1' },
          { x: 85, y: 50, label: '2' },
          { x: 85, y: 75, label: '3' },
          { x: 70, y: 25, label: '4' },
          { x: 70, y: 50, label: '5' },
          { x: 70, y: 75, label: '6' }
        ]
      }
    }
  },
  basketball: { 
    maxPlayers: 5,
    formations: {
      portrait: {
        A: [
          { x: 50, y: 85, label: 'PG' },
          { x: 25, y: 75, label: 'SG' },
          { x: 75, y: 75, label: 'SF' },
          { x: 35, y: 65, label: 'PF' },
          { x: 65, y: 65, label: 'C' }
        ],
        B: [
          { x: 50, y: 15, label: 'PG' },
          { x: 25, y: 25, label: 'SG' },
          { x: 75, y: 25, label: 'SF' },
          { x: 35, y: 35, label: 'PF' },
          { x: 65, y: 35, label: 'C' }
        ]
      },
      landscape: {
        A: [
          { x: 15, y: 50, label: 'PG' },
          { x: 25, y: 25, label: 'SG' },
          { x: 25, y: 75, label: 'SF' },
          { x: 35, y: 35, label: 'PF' },
          { x: 35, y: 65, label: 'C' }
        ],
        B: [
          { x: 85, y: 50, label: 'PG' },
          { x: 75, y: 25, label: 'SG' },
          { x: 75, y: 75, label: 'SF' },
          { x: 65, y: 35, label: 'PF' },
          { x: 65, y: 65, label: 'C' }
        ]
      }
    }
  }
}

const getMaxPlayers = () => {
  return SPORT_CONFIG[props.sport]?.maxPlayers || 5
}

const getFormation = (team, orient = orientation.value) => {
  return SPORT_CONFIG[props.sport]?.formations?.[orient]?.[team] || []
}

const initPlayers = () => {
  const formationA = getFormation('A')
  const formationB = getFormation('B')
  
  const teamAPlayers = formationA.map((pos, i) => ({
    id: `A-${i + 1}`,
    x: pos.x,
    y: pos.y,
    team: 'A',
    label: pos.label
  }))
  
  const teamBPlayers = formationB.map((pos, i) => ({
    id: `B-${i + 1}`,
    x: pos.x,
    y: pos.y,
    team: 'B',
    label: pos.label
  }))
  
  players.value = [
    { id: 'ball', x: 50, y: 50, team: 'ball' },
    ...teamAPlayers,
    ...teamBPlayers
  ]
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
    }
  })
}

watch(() => props.sport, () => {
  initPlayers()
}, { immediate: true })

watch(orientation, () => {
  repositionPlayers()
})

const canAddPlayer = (team) => {
  if (team === 'ball') return true
  const currentCount = players.value.filter(p => p.team === team).length
  return currentCount < getMaxPlayers()
}

const addPlayer = (team) => {
  if (!canAddPlayer(team)) return
  
  const id = Math.random().toString(36).substr(2, 9)
  const label = team === 'ball' ? '' : (players.value.filter(p => p.team === team).length + 1).toString()
  players.value.push({
    id,
    x: 50,
    y: 50,
    team,
    label
  })
}

const removePlayer = (id) => {
  players.value = players.value.filter(p => p.id !== id)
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
    ctx.lineWidth = stroke.width
    ctx.strokeStyle = stroke.color
    ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(stroke.points[i].x, stroke.points[i].y)
    }
    ctx.stroke()
  })

  if (currentStroke.value.length > 1) {
    ctx.beginPath()
    ctx.lineWidth = 3
    ctx.strokeStyle = color.value
    ctx.moveTo(currentStroke.value[0].x, currentStroke.value[0].y)
    for (let i = 1; i < currentStroke.value.length; i++) {
      ctx.lineTo(currentStroke.value[i].x, currentStroke.value[i].y)
    }
    ctx.stroke()
  }
}

const resizeCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const parent = canvas.parentElement
  if (parent) {
    canvas.width = parent.clientWidth
    canvas.height = parent.clientHeight
    redraw()
  }
}

watch([strokes, currentStroke, color], () => {
  redraw()
}, { deep: true })

watch(orientation, async () => {
  await nextTick()
  setTimeout(resizeCanvas, 50)
})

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
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  currentStroke.value = [{ x, y }]
  e.target.setPointerCapture(e.pointerId)
}

const handlePointerMove = (e) => {
  if (mode.value !== 'draw' || currentStroke.value.length === 0) return
  const canvas = canvasRef.value
  if (!canvas) return
  
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  currentStroke.value.push({ x, y })
}

const handlePointerUp = (e) => {
  if (mode.value !== 'draw' || currentStroke.value.length === 0) return
  
  strokes.value.push({ points: [...currentStroke.value], color: color.value, width: 3 })
  currentStroke.value = []
  e.target.releasePointerCapture(e.pointerId)
}

const undoLastStroke = () => {
  strokes.value.pop()
}

const clearStrokes = () => {
  strokes.value = []
}

</script>

<template>
  <div class="flex flex-col h-full bg-slate-50 dark:bg-slate-900">
    <div class="bg-white dark:bg-slate-800 px-2 py-2 shadow-sm border-b border-slate-200 dark:border-slate-700 flex flex-wrap gap-2 items-center justify-between z-10">
      <div class="flex gap-4">
        <button 
          @click="mode = 'move'"
          :class="['p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3 transition-colors', mode === 'move' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300']"
          :title="t('movePlayers')"
        >
          <Move :size="20" />
          <span class="hidden sm:inline text-sm font-medium">{{ t('move') }}</span>
        </button>
        <button 
          @click="mode = 'draw'"
          :class="['p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-3 transition-colors', mode === 'draw' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-300']"
          :title="t('drawTactics')"
        >
          <Pen :size="20" />
          <span class="hidden sm:inline text-sm font-medium">{{ t('draw') }}</span>
        </button>
      </div>

      <div v-if="mode === 'draw'" class="flex gap-2 items-center border-x px-2 border-slate-200 dark:border-slate-600 overflow-x-auto">
        <div class="flex gap-3">
          <button
            v-for="c in DRAWING_COLORS"
            :key="c"
            @click="color = c"
            :class="[
              'w-7 h-7 rounded-full border border-slate-200 dark:border-slate-600 shadow-sm transition-transform hover:scale-110',
              color === c && 'ring-2 ring-offset-1 ring-blue-500 scale-110'
            ]"
            :style="{ backgroundColor: c }"
            :title="c"
          />
        </div>
        
        <div class="w-px h-7 bg-slate-200 dark:bg-slate-600 mx-2"></div>

        <button @click="undoLastStroke" class="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg" :title="t('undo')">
          <Undo :size="18" />
        </button>
        <button @click="clearStrokes" class="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg" :title="t('clearDrawings')">
          <Eraser :size="18" />
        </button>
      </div>

      <div class="flex gap-6 items-center ml-auto">
        <div class="hidden md:flex bg-slate-100 dark:bg-slate-700 rounded-xl p-1.5">
          <button
            @click="orientation = 'portrait'"
            :class="['p-2 rounded-lg transition-all', orientation === 'portrait' ? 'bg-white dark:bg-slate-600 shadow text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300']"
            :title="t('portrait')"
          >
            <Smartphone :size="18" />
          </button>
          <button
            @click="orientation = 'landscape'"
            :class="['p-1.5 rounded-md transition-all', orientation === 'landscape' ? 'bg-white dark:bg-slate-600 shadow text-slate-900 dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300']"
            :title="t('landscape')"
          >
            <Monitor :size="18" />
          </button>
        </div>

        <div class="flex gap-4 items-center">
          <button 
            @click="addPlayer('A')" 
            :disabled="!canAddPlayer('A')"
            :class="[
              'w-10 h-10 rounded-full text-white flex items-center justify-center shadow-sm transition-all',
              canAddPlayer('A') ? 'bg-red-600 hover:bg-red-700 hover:scale-105 active:scale-95' : 'bg-red-400 opacity-50 cursor-not-allowed'
            ]"
            :title="t('teamA') + ` (${players.filter(p => p.team === 'A').length}/${getMaxPlayers()})`"
          >
            <UserPlus :size="16" />
          </button>
          <button 
            @click="addPlayer('B')" 
            :disabled="!canAddPlayer('B')"
            :class="[
              'w-10 h-10 rounded-full text-white flex items-center justify-center shadow-sm transition-all',
              canAddPlayer('B') ? 'bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95' : 'bg-blue-400 opacity-50 cursor-not-allowed'
            ]"
            :title="t('teamB') + ` (${players.filter(p => p.team === 'B').length}/${getMaxPlayers()})`"
          >
            <UserPlus :size="16" />
          </button>
          <button 
            @click="addPlayer('ball')" 
            class="w-10 h-10 rounded-full bg-yellow-400 hover:bg-yellow-500 text-white flex items-center justify-center shadow-sm transition-transform hover:scale-105 active:scale-95"
            :title="t('ball')"
          >
            <Circle :size="16" fill="currentColor" class="text-white" />
          </button>
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-auto bg-slate-200 dark:bg-slate-800 flex items-center justify-center p-2 relative">
      <div class="absolute top-2 left-2 md:hidden z-40 bg-white/80 dark:bg-slate-700/80 backdrop-blur rounded-xl shadow p-2.5 flex gap-2">
        <button
          @click="orientation = 'portrait'"
          :class="['p-1.5 rounded-md transition-all', orientation === 'portrait' ? 'bg-white dark:bg-slate-600 shadow text-slate-900 dark:text-white' : 'text-slate-400']"
        >
          <Smartphone :size="16" />
        </button>
        <button
          @click="orientation = 'landscape'"
          :class="['p-1.5 rounded-md transition-all', orientation === 'landscape' ? 'bg-white dark:bg-slate-600 shadow text-slate-900 dark:text-white' : 'text-slate-400']"
        >
          <Monitor :size="16" />
        </button>
      </div>

      <div 
        ref="boardRef"
        data-board
        :class="[
          'relative bg-white dark:bg-slate-700 shadow-xl rounded-lg overflow-hidden select-none transition-all duration-300 ease-in-out',
          orientation === 'portrait' ? 'w-full max-w-lg aspect-[0.7]' : 'w-full max-w-4xl aspect-[1.43]'
        ]"
      >
        <div class="absolute inset-0 pointer-events-none">
          <Fields :sport="sport" :orientation="orientation" />
        </div>

        <canvas
          ref="canvasRef"
          :class="['absolute inset-0 z-20 touch-none', mode === 'draw' ? 'cursor-crosshair' : 'pointer-events-none']"
          @pointerdown="handlePointerDown"
          @pointermove="handlePointerMove"
          @pointerup="handlePointerUp"
          @pointerleave="handlePointerUp"
        />

        <div class="absolute inset-0 z-30 pointer-events-none">
          <DraggablePlayer
            v-for="player in players"
            :key="player.id"
            :player="player"
            :can-drag="mode === 'move'"
            @remove="removePlayer(player.id)"
            @update-position="updatePlayerPosition"
          />
        </div>
      </div>
    </div>
  </div>
</template>
