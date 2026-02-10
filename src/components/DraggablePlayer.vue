<script setup>
import { ref, computed } from 'vue'
import { Trash2 } from 'lucide-vue-next'

const props = defineProps({
  player: {
    type: Object,
    required: true
  },
  canDrag: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['remove', 'updatePosition'])

const isDragging = ref(false)
const dragOffset = ref({ x: 0, y: 0 })

const isBall = computed(() => props.player.team === 'ball')

const playerStyle = computed(() => ({
  left: `${props.player.x}%`,
  top: `${props.player.y}%`,
  transform: 'translate(-50%, -50%)',
  touchAction: 'none',
  pointerEvents: props.canDrag ? 'auto' : 'none'
}))

const playerClasses = computed(() => {
  const base = 'flex items-center justify-center rounded-full shadow-md border-2 border-white font-bold select-none transition-transform hover:scale-110'
  if (isBall.value) {
    return `${base} w-5 h-5 md:w-6 md:h-6 bg-yellow-400 text-transparent`
  }
  if (props.player.team === 'A') {
    return `${base} w-8 h-8 md:w-10 md:h-10 text-white bg-red-600`
  }
  return `${base} w-8 h-8 md:w-10 md:h-10 text-white bg-blue-600`
})

const handlePointerDown = (e) => {
  if (!props.canDrag) return
  isDragging.value = true
  e.target.setPointerCapture(e.pointerId)
}

const handlePointerMove = (e) => {
  if (!isDragging.value || !props.canDrag) return
  
  const container = e.target.closest('[data-board]')
  if (!container) return
  
  const rect = container.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  
  emit('updatePosition', props.player.id, 
    Math.max(0, Math.min(100, x)), 
    Math.max(0, Math.min(100, y))
  )
}

const handlePointerUp = (e) => {
  if (!isDragging.value) return
  isDragging.value = false
  e.target.releasePointerCapture(e.pointerId)
}

const handleRemove = (e) => {
  e.stopPropagation()
  emit('remove')
}
</script>

<template>
  <div
    class="absolute group cursor-grab active:cursor-grabbing"
    :style="playerStyle"
    @pointerdown="handlePointerDown"
    @pointermove="handlePointerMove"
    @pointerup="handlePointerUp"
    @pointerleave="handlePointerUp"
  >
    <div :class="playerClasses">
      {{ isBall ? '' : player.label }}
    </div>
    
    <button 
      v-if="canDrag"
      @click="handleRemove"
      class="absolute -top-3 -right-3 md:-top-2 md:-right-2 bg-slate-800 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm z-50"
      title="Remove"
    >
      <Trash2 :size="12" />
    </button>
  </div>
</template>
