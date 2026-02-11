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
const orientation = ref('landscape')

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
    defaultFormation: '2-2',
    formations: {
      '1-2-1': {
        name: '1-2-1',
        portrait: {
          A: [
            { x: 50, y: 90, label: 'GK' },
            { x: 50, y: 75, label: '2' },
            { x: 25, y: 60, label: '3' },
            { x: 75, y: 60, label: '4' },
            { x: 50, y: 45, label: '5' }
          ],
          B: [
            { x: 50, y: 10, label: 'GK' },
            { x: 50, y: 25, label: '2' },
            { x: 25, y: 40, label: '3' },
            { x: 75, y: 40, label: '4' },
            { x: 50, y: 55, label: '5' }
          ]
        },
        landscape: {
          A: [
            { x: 8, y: 50, label: 'GK' },
            { x: 22, y: 50, label: '2' },
            { x: 35, y: 25, label: '3' },
            { x: 35, y: 75, label: '4' },
            { x: 48, y: 50, label: '5' }
          ],
          B: [
            { x: 92, y: 50, label: 'GK' },
            { x: 78, y: 50, label: '2' },
            { x: 65, y: 25, label: '3' },
            { x: 65, y: 75, label: '4' },
            { x: 52, y: 50, label: '5' }
          ]
        }
      },
      '2-2': {
        name: '2-2',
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
      },
      '3-1': {
        name: '3-1',
        portrait: {
          A: [
            { x: 50, y: 90, label: 'GK' },
            { x: 20, y: 72, label: '2' },
            { x: 50, y: 72, label: '3' },
            { x: 80, y: 72, label: '4' },
            { x: 50, y: 55, label: '5' }
          ],
          B: [
            { x: 50, y: 10, label: 'GK' },
            { x: 20, y: 28, label: '2' },
            { x: 50, y: 28, label: '3' },
            { x: 80, y: 28, label: '4' },
            { x: 50, y: 45, label: '5' }
          ]
        },
        landscape: {
          A: [
            { x: 8, y: 50, label: 'GK' },
            { x: 25, y: 20, label: '2' },
            { x: 25, y: 50, label: '3' },
            { x: 25, y: 80, label: '4' },
            { x: 42, y: 50, label: '5' }
          ],
          B: [
            { x: 92, y: 50, label: 'GK' },
            { x: 75, y: 20, label: '2' },
            { x: 75, y: 50, label: '3' },
            { x: 75, y: 80, label: '4' },
            { x: 58, y: 50, label: '5' }
          ]
        }
      },
      '4-0': {
        name: '4-0',
        portrait: {
          A: [
            { x: 50, y: 90, label: 'GK' },
            { x: 15, y: 70, label: '2' },
            { x: 38, y: 70, label: '3' },
            { x: 62, y: 70, label: '4' },
            { x: 85, y: 70, label: '5' }
          ],
          B: [
            { x: 50, y: 10, label: 'GK' },
            { x: 15, y: 30, label: '2' },
            { x: 38, y: 30, label: '3' },
            { x: 62, y: 30, label: '4' },
            { x: 85, y: 30, label: '5' }
          ]
        },
        landscape: {
          A: [
            { x: 8, y: 50, label: 'GK' },
            { x: 28, y: 15, label: '2' },
            { x: 28, y: 38, label: '3' },
            { x: 28, y: 62, label: '4' },
            { x: 28, y: 85, label: '5' }
          ],
          B: [
            { x: 92, y: 50, label: 'GK' },
            { x: 72, y: 15, label: '2' },
            { x: 72, y: 38, label: '3' },
            { x: 72, y: 62, label: '4' },
            { x: 72, y: 85, label: '5' }
          ]
        }
      },
      'GK-Linha': {
        name: 'GK-Linha',
        portrait: {
          A: [
            { x: 15, y: 70, label: '1' },
            { x: 38, y: 70, label: '2' },
            { x: 50, y: 58, label: '3' },
            { x: 62, y: 70, label: '4' },
            { x: 85, y: 70, label: '5' }
          ],
          B: [
            { x: 50, y: 10, label: 'GK' },
            { x: 15, y: 30, label: '2' },
            { x: 38, y: 30, label: '3' },
            { x: 62, y: 30, label: '4' },
            { x: 85, y: 30, label: '5' }
          ]
        },
        landscape: {
          A: [
            { x: 28, y: 15, label: '1' },
            { x: 28, y: 38, label: '2' },
            { x: 42, y: 50, label: '3' },
            { x: 28, y: 62, label: '4' },
            { x: 28, y: 85, label: '5' }
          ],
          B: [
            { x: 92, y: 50, label: 'GK' },
            { x: 72, y: 15, label: '2' },
            { x: 72, y: 38, label: '3' },
            { x: 72, y: 62, label: '4' },
            { x: 72, y: 85, label: '5' }
          ]
        }
      }
    }
  },
  soccer: { 
    maxPlayers: 11,
    defaultFormation: '4-4-2',
    formations: {
      '4-4-2': {
        name: '4-4-2',
        portrait: {
          A: [
            { x: 50, y: 95, label: 'GK' },
            { x: 15, y: 82, label: '2' },
            { x: 38, y: 82, label: '3' },
            { x: 62, y: 82, label: '4' },
            { x: 85, y: 82, label: '5' },
            { x: 15, y: 65, label: '6' },
            { x: 38, y: 65, label: '7' },
            { x: 62, y: 65, label: '8' },
            { x: 85, y: 65, label: '9' },
            { x: 35, y: 52, label: '10' },
            { x: 65, y: 52, label: '11' }
          ],
          B: [
            { x: 50, y: 5, label: 'GK' },
            { x: 15, y: 18, label: '2' },
            { x: 38, y: 18, label: '3' },
            { x: 62, y: 18, label: '4' },
            { x: 85, y: 18, label: '5' },
            { x: 15, y: 35, label: '6' },
            { x: 38, y: 35, label: '7' },
            { x: 62, y: 35, label: '8' },
            { x: 85, y: 35, label: '9' },
            { x: 35, y: 48, label: '10' },
            { x: 65, y: 48, label: '11' }
          ]
        },
        landscape: {
          A: [
            { x: 5, y: 50, label: 'GK' },
            { x: 18, y: 12, label: '2' },
            { x: 18, y: 37, label: '3' },
            { x: 18, y: 63, label: '4' },
            { x: 18, y: 88, label: '5' },
            { x: 32, y: 12, label: '6' },
            { x: 32, y: 37, label: '7' },
            { x: 32, y: 63, label: '8' },
            { x: 32, y: 88, label: '9' },
            { x: 45, y: 35, label: '10' },
            { x: 45, y: 65, label: '11' }
          ],
          B: [
            { x: 95, y: 50, label: 'GK' },
            { x: 82, y: 12, label: '2' },
            { x: 82, y: 37, label: '3' },
            { x: 82, y: 63, label: '4' },
            { x: 82, y: 88, label: '5' },
            { x: 68, y: 12, label: '6' },
            { x: 68, y: 37, label: '7' },
            { x: 68, y: 63, label: '8' },
            { x: 68, y: 88, label: '9' },
            { x: 55, y: 35, label: '10' },
            { x: 55, y: 65, label: '11' }
          ]
        }
      },
      '4-3-3': {
        name: '4-3-3',
        portrait: {
          A: [
            { x: 50, y: 95, label: 'GK' },
            { x: 15, y: 82, label: '2' },
            { x: 38, y: 82, label: '3' },
            { x: 62, y: 82, label: '4' },
            { x: 85, y: 82, label: '5' },
            { x: 30, y: 65, label: '6' },
            { x: 50, y: 65, label: '7' },
            { x: 70, y: 65, label: '8' },
            { x: 20, y: 52, label: '9' },
            { x: 50, y: 52, label: '10' },
            { x: 80, y: 52, label: '11' }
          ],
          B: [
            { x: 50, y: 5, label: 'GK' },
            { x: 15, y: 18, label: '2' },
            { x: 38, y: 18, label: '3' },
            { x: 62, y: 18, label: '4' },
            { x: 85, y: 18, label: '5' },
            { x: 30, y: 35, label: '6' },
            { x: 50, y: 35, label: '7' },
            { x: 70, y: 35, label: '8' },
            { x: 20, y: 48, label: '9' },
            { x: 50, y: 48, label: '10' },
            { x: 80, y: 48, label: '11' }
          ]
        },
        landscape: {
          A: [
            { x: 5, y: 50, label: 'GK' },
            { x: 18, y: 12, label: '2' },
            { x: 18, y: 37, label: '3' },
            { x: 18, y: 63, label: '4' },
            { x: 18, y: 88, label: '5' },
            { x: 32, y: 30, label: '6' },
            { x: 32, y: 50, label: '7' },
            { x: 32, y: 70, label: '8' },
            { x: 45, y: 20, label: '9' },
            { x: 45, y: 50, label: '10' },
            { x: 45, y: 80, label: '11' }
          ],
          B: [
            { x: 95, y: 50, label: 'GK' },
            { x: 82, y: 12, label: '2' },
            { x: 82, y: 37, label: '3' },
            { x: 82, y: 63, label: '4' },
            { x: 82, y: 88, label: '5' },
            { x: 68, y: 30, label: '6' },
            { x: 68, y: 50, label: '7' },
            { x: 68, y: 70, label: '8' },
            { x: 55, y: 20, label: '9' },
            { x: 55, y: 50, label: '10' },
            { x: 55, y: 80, label: '11' }
          ]
        }
      },
      '3-5-2': {
        name: '3-5-2',
        portrait: {
          A: [
            { x: 50, y: 95, label: 'GK' },
            { x: 25, y: 82, label: '2' },
            { x: 50, y: 82, label: '3' },
            { x: 75, y: 82, label: '4' },
            { x: 10, y: 65, label: '5' },
            { x: 30, y: 65, label: '6' },
            { x: 50, y: 65, label: '7' },
            { x: 70, y: 65, label: '8' },
            { x: 90, y: 65, label: '9' },
            { x: 35, y: 52, label: '10' },
            { x: 65, y: 52, label: '11' }
          ],
          B: [
            { x: 50, y: 5, label: 'GK' },
            { x: 25, y: 18, label: '2' },
            { x: 50, y: 18, label: '3' },
            { x: 75, y: 18, label: '4' },
            { x: 10, y: 35, label: '5' },
            { x: 30, y: 35, label: '6' },
            { x: 50, y: 35, label: '7' },
            { x: 70, y: 35, label: '8' },
            { x: 90, y: 35, label: '9' },
            { x: 35, y: 48, label: '10' },
            { x: 65, y: 48, label: '11' }
          ]
        },
        landscape: {
          A: [
            { x: 5, y: 50, label: 'GK' },
            { x: 18, y: 25, label: '2' },
            { x: 18, y: 50, label: '3' },
            { x: 18, y: 75, label: '4' },
            { x: 32, y: 10, label: '5' },
            { x: 32, y: 30, label: '6' },
            { x: 32, y: 50, label: '7' },
            { x: 32, y: 70, label: '8' },
            { x: 32, y: 90, label: '9' },
            { x: 45, y: 35, label: '10' },
            { x: 45, y: 65, label: '11' }
          ],
          B: [
            { x: 95, y: 50, label: 'GK' },
            { x: 82, y: 25, label: '2' },
            { x: 82, y: 50, label: '3' },
            { x: 82, y: 75, label: '4' },
            { x: 68, y: 10, label: '5' },
            { x: 68, y: 30, label: '6' },
            { x: 68, y: 50, label: '7' },
            { x: 68, y: 70, label: '8' },
            { x: 68, y: 90, label: '9' },
            { x: 55, y: 35, label: '10' },
            { x: 55, y: 65, label: '11' }
          ]
        }
      },
      '4-2-3-1': {
        name: '4-2-3-1',
        portrait: {
          A: [
            { x: 50, y: 95, label: 'GK' },
            { x: 15, y: 82, label: '2' },
            { x: 38, y: 82, label: '3' },
            { x: 62, y: 82, label: '4' },
            { x: 85, y: 82, label: '5' },
            { x: 35, y: 70, label: '6' },
            { x: 65, y: 70, label: '7' },
            { x: 20, y: 58, label: '8' },
            { x: 50, y: 58, label: '9' },
            { x: 80, y: 58, label: '10' },
            { x: 50, y: 48, label: '11' }
          ],
          B: [
            { x: 50, y: 5, label: 'GK' },
            { x: 15, y: 18, label: '2' },
            { x: 38, y: 18, label: '3' },
            { x: 62, y: 18, label: '4' },
            { x: 85, y: 18, label: '5' },
            { x: 35, y: 30, label: '6' },
            { x: 65, y: 30, label: '7' },
            { x: 20, y: 42, label: '8' },
            { x: 50, y: 42, label: '9' },
            { x: 80, y: 42, label: '10' },
            { x: 50, y: 52, label: '11' }
          ]
        },
        landscape: {
          A: [
            { x: 5, y: 50, label: 'GK' },
            { x: 18, y: 12, label: '2' },
            { x: 18, y: 37, label: '3' },
            { x: 18, y: 63, label: '4' },
            { x: 18, y: 88, label: '5' },
            { x: 28, y: 35, label: '6' },
            { x: 28, y: 65, label: '7' },
            { x: 40, y: 20, label: '8' },
            { x: 40, y: 50, label: '9' },
            { x: 40, y: 80, label: '10' },
            { x: 48, y: 50, label: '11' }
          ],
          B: [
            { x: 95, y: 50, label: 'GK' },
            { x: 82, y: 12, label: '2' },
            { x: 82, y: 37, label: '3' },
            { x: 82, y: 63, label: '4' },
            { x: 82, y: 88, label: '5' },
            { x: 72, y: 35, label: '6' },
            { x: 72, y: 65, label: '7' },
            { x: 60, y: 20, label: '8' },
            { x: 60, y: 50, label: '9' },
            { x: 60, y: 80, label: '10' },
            { x: 52, y: 50, label: '11' }
          ]
        }
      },
      '5-3-2': {
        name: '5-3-2',
        portrait: {
          A: [
            { x: 50, y: 95, label: 'GK' },
            { x: 10, y: 82, label: '2' },
            { x: 30, y: 82, label: '3' },
            { x: 50, y: 82, label: '4' },
            { x: 70, y: 82, label: '5' },
            { x: 90, y: 82, label: '6' },
            { x: 25, y: 65, label: '7' },
            { x: 50, y: 65, label: '8' },
            { x: 75, y: 65, label: '9' },
            { x: 35, y: 52, label: '10' },
            { x: 65, y: 52, label: '11' }
          ],
          B: [
            { x: 50, y: 5, label: 'GK' },
            { x: 10, y: 18, label: '2' },
            { x: 30, y: 18, label: '3' },
            { x: 50, y: 18, label: '4' },
            { x: 70, y: 18, label: '5' },
            { x: 90, y: 18, label: '6' },
            { x: 25, y: 35, label: '7' },
            { x: 50, y: 35, label: '8' },
            { x: 75, y: 35, label: '9' },
            { x: 35, y: 48, label: '10' },
            { x: 65, y: 48, label: '11' }
          ]
        },
        landscape: {
          A: [
            { x: 5, y: 50, label: 'GK' },
            { x: 18, y: 10, label: '2' },
            { x: 18, y: 30, label: '3' },
            { x: 18, y: 50, label: '4' },
            { x: 18, y: 70, label: '5' },
            { x: 18, y: 90, label: '6' },
            { x: 32, y: 25, label: '7' },
            { x: 32, y: 50, label: '8' },
            { x: 32, y: 75, label: '9' },
            { x: 45, y: 35, label: '10' },
            { x: 45, y: 65, label: '11' }
          ],
          B: [
            { x: 95, y: 50, label: 'GK' },
            { x: 82, y: 10, label: '2' },
            { x: 82, y: 30, label: '3' },
            { x: 82, y: 50, label: '4' },
            { x: 82, y: 70, label: '5' },
            { x: 82, y: 90, label: '6' },
            { x: 68, y: 25, label: '7' },
            { x: 68, y: 50, label: '8' },
            { x: 68, y: 75, label: '9' },
            { x: 55, y: 35, label: '10' },
            { x: 55, y: 65, label: '11' }
          ]
        }
      }
    }
  },
  volleyball: { 
    maxPlayers: 6,
    defaultFormation: '4-2',
    formations: {
      '4-2': {
        name: '4-2',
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
      },
      '5-1': {
        name: '5-1',
        portrait: {
          A: [
            { x: 20, y: 85, label: 'L' },
            { x: 40, y: 85, label: 'OH' },
            { x: 60, y: 85, label: 'S' },
            { x: 80, y: 85, label: 'OH' },
            { x: 30, y: 70, label: 'MB' },
            { x: 70, y: 70, label: 'OP' }
          ],
          B: [
            { x: 20, y: 15, label: 'L' },
            { x: 40, y: 15, label: 'OH' },
            { x: 60, y: 15, label: 'S' },
            { x: 80, y: 15, label: 'OH' },
            { x: 30, y: 30, label: 'MB' },
            { x: 70, y: 30, label: 'OP' }
          ]
        },
        landscape: {
          A: [
            { x: 15, y: 20, label: 'L' },
            { x: 15, y: 40, label: 'OH' },
            { x: 15, y: 60, label: 'S' },
            { x: 15, y: 80, label: 'OH' },
            { x: 30, y: 30, label: 'MB' },
            { x: 30, y: 70, label: 'OP' }
          ],
          B: [
            { x: 85, y: 20, label: 'L' },
            { x: 85, y: 40, label: 'OH' },
            { x: 85, y: 60, label: 'S' },
            { x: 85, y: 80, label: 'OH' },
            { x: 70, y: 30, label: 'MB' },
            { x: 70, y: 70, label: 'OP' }
          ]
        }
      },
      '6-2': {
        name: '6-2',
        portrait: {
          A: [
            { x: 17, y: 85, label: 'S1' },
            { x: 50, y: 85, label: 'MB' },
            { x: 83, y: 85, label: 'S2' },
            { x: 17, y: 70, label: 'OH' },
            { x: 50, y: 70, label: 'MB' },
            { x: 83, y: 70, label: 'OH' }
          ],
          B: [
            { x: 17, y: 15, label: 'S1' },
            { x: 50, y: 15, label: 'MB' },
            { x: 83, y: 15, label: 'S2' },
            { x: 17, y: 30, label: 'OH' },
            { x: 50, y: 30, label: 'MB' },
            { x: 83, y: 30, label: 'OH' }
          ]
        },
        landscape: {
          A: [
            { x: 15, y: 17, label: 'S1' },
            { x: 15, y: 50, label: 'MB' },
            { x: 15, y: 83, label: 'S2' },
            { x: 30, y: 17, label: 'OH' },
            { x: 30, y: 50, label: 'MB' },
            { x: 30, y: 83, label: 'OH' }
          ],
          B: [
            { x: 85, y: 17, label: 'S1' },
            { x: 85, y: 50, label: 'MB' },
            { x: 85, y: 83, label: 'S2' },
            { x: 70, y: 17, label: 'OH' },
            { x: 70, y: 50, label: 'MB' },
            { x: 70, y: 83, label: 'OH' }
          ]
        }
      }
    }
  },
  basketball: { 
    maxPlayers: 5,
    defaultFormation: '1-2-2',
    formations: {
      '1-2-2': {
        name: '1-2-2',
        portrait: {
          A: [
            { x: 50, y: 85, label: 'PG' },
            { x: 25, y: 72, label: 'SG' },
            { x: 75, y: 72, label: 'SF' },
            { x: 30, y: 60, label: 'PF' },
            { x: 70, y: 60, label: 'C' }
          ],
          B: [
            { x: 50, y: 15, label: 'PG' },
            { x: 25, y: 28, label: 'SG' },
            { x: 75, y: 28, label: 'SF' },
            { x: 30, y: 40, label: 'PF' },
            { x: 70, y: 40, label: 'C' }
          ]
        },
        landscape: {
          A: [
            { x: 15, y: 50, label: 'PG' },
            { x: 28, y: 25, label: 'SG' },
            { x: 28, y: 75, label: 'SF' },
            { x: 40, y: 30, label: 'PF' },
            { x: 40, y: 70, label: 'C' }
          ],
          B: [
            { x: 85, y: 50, label: 'PG' },
            { x: 72, y: 25, label: 'SG' },
            { x: 72, y: 75, label: 'SF' },
            { x: 60, y: 30, label: 'PF' },
            { x: 60, y: 70, label: 'C' }
          ]
        }
      },
      '2-1-2': {
        name: '2-1-2',
        portrait: {
          A: [
            { x: 30, y: 85, label: 'PG' },
            { x: 70, y: 85, label: 'SG' },
            { x: 50, y: 70, label: 'SF' },
            { x: 30, y: 58, label: 'PF' },
            { x: 70, y: 58, label: 'C' }
          ],
          B: [
            { x: 30, y: 15, label: 'PG' },
            { x: 70, y: 15, label: 'SG' },
            { x: 50, y: 30, label: 'SF' },
            { x: 30, y: 42, label: 'PF' },
            { x: 70, y: 42, label: 'C' }
          ]
        },
        landscape: {
          A: [
            { x: 15, y: 30, label: 'PG' },
            { x: 15, y: 70, label: 'SG' },
            { x: 30, y: 50, label: 'SF' },
            { x: 42, y: 30, label: 'PF' },
            { x: 42, y: 70, label: 'C' }
          ],
          B: [
            { x: 85, y: 30, label: 'PG' },
            { x: 85, y: 70, label: 'SG' },
            { x: 70, y: 50, label: 'SF' },
            { x: 58, y: 30, label: 'PF' },
            { x: 58, y: 70, label: 'C' }
          ]
        }
      },
      '1-3-1': {
        name: '1-3-1',
        portrait: {
          A: [
            { x: 50, y: 88, label: 'PG' },
            { x: 20, y: 72, label: 'SG' },
            { x: 50, y: 72, label: 'SF' },
            { x: 80, y: 72, label: 'PF' },
            { x: 50, y: 58, label: 'C' }
          ],
          B: [
            { x: 50, y: 12, label: 'PG' },
            { x: 20, y: 28, label: 'SG' },
            { x: 50, y: 28, label: 'SF' },
            { x: 80, y: 28, label: 'PF' },
            { x: 50, y: 42, label: 'C' }
          ]
        },
        landscape: {
          A: [
            { x: 12, y: 50, label: 'PG' },
            { x: 28, y: 20, label: 'SG' },
            { x: 28, y: 50, label: 'SF' },
            { x: 28, y: 80, label: 'PF' },
            { x: 42, y: 50, label: 'C' }
          ],
          B: [
            { x: 88, y: 50, label: 'PG' },
            { x: 72, y: 20, label: 'SG' },
            { x: 72, y: 50, label: 'SF' },
            { x: 72, y: 80, label: 'PF' },
            { x: 58, y: 50, label: 'C' }
          ]
        }
      },
      '2-3': {
        name: '2-3',
        portrait: {
          A: [
            { x: 30, y: 88, label: 'PG' },
            { x: 70, y: 88, label: 'SG' },
            { x: 20, y: 68, label: 'SF' },
            { x: 50, y: 68, label: 'PF' },
            { x: 80, y: 68, label: 'C' }
          ],
          B: [
            { x: 30, y: 12, label: 'PG' },
            { x: 70, y: 12, label: 'SG' },
            { x: 20, y: 32, label: 'SF' },
            { x: 50, y: 32, label: 'PF' },
            { x: 80, y: 32, label: 'C' }
          ]
        },
        landscape: {
          A: [
            { x: 12, y: 30, label: 'PG' },
            { x: 12, y: 70, label: 'SG' },
            { x: 32, y: 20, label: 'SF' },
            { x: 32, y: 50, label: 'PF' },
            { x: 32, y: 80, label: 'C' }
          ],
          B: [
            { x: 88, y: 30, label: 'PG' },
            { x: 88, y: 70, label: 'SG' },
            { x: 68, y: 20, label: 'SF' },
            { x: 68, y: 50, label: 'PF' },
            { x: 68, y: 80, label: 'C' }
          ]
        }
      }
    }
  }
}

const selectedFormation = ref('')

const getMaxPlayers = () => {
  return SPORT_CONFIG[props.sport]?.maxPlayers || 5
}

const getAvailableFormations = () => {
  const config = SPORT_CONFIG[props.sport]
  if (!config) return []
  return Object.keys(config.formations)
}

const getFormation = (team, orient = orientation.value) => {
  const config = SPORT_CONFIG[props.sport]
  if (!config) return []
  const formationKey = selectedFormation.value || config.defaultFormation
  const formation = config.formations[formationKey]
  if (!formation) return []
  return formation[orient]?.[team] || []
}

const applyFormation = (formationKey) => {
  selectedFormation.value = formationKey
  
  const config = SPORT_CONFIG[props.sport]
  if (!config) return
  
  const formation = config.formations[formationKey]
  if (!formation) return
  
  const formationA = formation[orientation.value]?.A || []
  const formationB = formation[orientation.value]?.B || []
  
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

      <div class="flex gap-1 items-center border-x px-2 border-slate-200 dark:border-slate-600 overflow-x-auto">
        <button
          v-for="formation in getAvailableFormations()"
          :key="formation"
          @click="applyFormation(formation)"
          :class="[
            'px-2 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap',
            selectedFormation === formation 
              ? 'bg-blue-500 text-white shadow-sm' 
              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
          ]"
        >
          {{ formation }}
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

        <div class="flex gap-2 items-center">
          <button 
            @click="addPlayer('A')" 
            :disabled="!canAddPlayer('A')"
            :class="[
              'w-9 h-9 rounded-full text-white flex items-center justify-center shadow-sm transition-all',
              canAddPlayer('A') ? 'bg-red-600 hover:bg-red-700 hover:scale-105 active:scale-95' : 'bg-red-400 opacity-50 cursor-not-allowed'
            ]"
            :title="t('teamA') + ` (${players.filter(p => p.team === 'A').length}/${getMaxPlayers()})`"
          >
            <UserPlus :size="14" />
          </button>
          <button 
            @click="clearTeam('A')" 
            class="w-7 h-7 rounded-full bg-red-200 hover:bg-red-300 dark:bg-red-900 dark:hover:bg-red-800 text-red-600 dark:text-red-400 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            :title="t('clearTeam') + ' A'"
          >
            <Trash2 :size="12" />
          </button>
          <div class="w-px h-6 bg-slate-300 dark:bg-slate-600 mx-1"></div>
          <button 
            @click="addPlayer('B')" 
            :disabled="!canAddPlayer('B')"
            :class="[
              'w-9 h-9 rounded-full text-white flex items-center justify-center shadow-sm transition-all',
              canAddPlayer('B') ? 'bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95' : 'bg-blue-400 opacity-50 cursor-not-allowed'
            ]"
            :title="t('teamB') + ` (${players.filter(p => p.team === 'B').length}/${getMaxPlayers()})`"
          >
            <UserPlus :size="14" />
          </button>
          <button 
            @click="clearTeam('B')" 
            class="w-7 h-7 rounded-full bg-blue-200 hover:bg-blue-300 dark:bg-blue-900 dark:hover:bg-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            :title="t('clearTeam') + ' B'"
          >
            <Trash2 :size="12" />
          </button>
          <div class="w-px h-6 bg-slate-300 dark:bg-slate-600 mx-1"></div>
          <button 
            @click="addPlayer('ball')" 
            class="w-9 h-9 rounded-full bg-yellow-400 hover:bg-yellow-500 text-white flex items-center justify-center shadow-sm transition-transform hover:scale-105 active:scale-95"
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
