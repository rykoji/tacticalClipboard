<script setup>
defineProps({
  sport: {
    type: String,
    required: true,
    validator: (value) => ['soccer', 'futsal', 'basketball', 'volleyball'].includes(value)
  },
  orientation: {
    type: String,
    default: 'portrait',
    validator: (value) => ['portrait', 'landscape'].includes(value)
  }
})
</script>

<template>
  <!-- SOCCER -->
  <template v-if="sport === 'soccer'">
    <svg v-if="orientation === 'landscape'" viewBox="0 0 100 70" class="w-full h-full bg-green-600">
      <rect x="0" y="0" width="100" height="70" fill="#4ade80" />
      <rect x="5" y="5" width="90" height="60" fill="none" stroke="white" stroke-width="0.5" />
      <line x1="50" y1="5" x2="50" y2="65" stroke="white" stroke-width="0.5" />
      <circle cx="50" cy="35" r="8" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="50" cy="35" r="0.5" fill="white" />
      <rect x="5" y="25" width="5" height="20" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="5" y="16" width="15" height="38" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="10" cy="35" r="0.5" fill="white" />
      <path d="M 20 28 A 8 8 0 0 1 20 42" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="90" y="25" width="5" height="20" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="80" y="16" width="15" height="38" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="90" cy="35" r="0.5" fill="white" />
      <path d="M 80 28 A 8 8 0 0 0 80 42" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 5 6 A 1 1 0 0 0 6 5" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 95 6 A 1 1 0 0 1 94 5" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 5 64 A 1 1 0 0 1 6 65" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 95 64 A 1 1 0 0 0 94 65" fill="none" stroke="white" stroke-width="0.5" />
    </svg>
    <svg v-else viewBox="0 0 70 100" class="w-full h-full bg-green-600">
      <rect x="0" y="0" width="70" height="100" fill="#4ade80" />
      <rect x="5" y="5" width="60" height="90" fill="none" stroke="white" stroke-width="0.5" />
      <line x1="5" y1="50" x2="65" y2="50" stroke="white" stroke-width="0.5" />
      <circle cx="35" cy="50" r="8" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="35" cy="50" r="0.5" fill="white" />
      <rect x="25" y="0" width="20" height="5" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="16" y="5" width="38" height="15" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="35" cy="10" r="0.5" fill="white" />
      <path d="M 28 20 A 8 8 0 0 0 42 20" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="25" y="95" width="20" height="5" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="16" y="80" width="38" height="15" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="35" cy="90" r="0.5" fill="white" />
      <path d="M 28 80 A 8 8 0 0 1 42 80" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 5 6 A 1 1 0 0 1 6 5" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 65 6 A 1 1 0 0 0 64 5" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 5 94 A 1 1 0 0 0 6 95" fill="none" stroke="white" stroke-width="0.5" />
      <path d="M 65 94 A 1 1 0 0 1 64 95" fill="none" stroke="white" stroke-width="0.5" />
    </svg>
  </template>

  <!-- FUTSAL -->
  <template v-else-if="sport === 'futsal'">
    <svg v-if="orientation === 'landscape'" viewBox="0 0 100 60" class="w-full h-full bg-blue-500">
      <rect x="0" y="0" width="100" height="60" fill="#3b82f6" />
      <rect x="5" y="5" width="90" height="50" fill="none" stroke="white" stroke-width="0.5" />
      <line x1="50" y1="5" x2="50" y2="55" stroke="white" stroke-width="0.5" />
      <circle cx="50" cy="30" r="6" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="50" cy="30" r="0.5" fill="white" />
      <path d="M 5 20 Q 15 20 15 30 Q 15 40 5 40" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="11" cy="30" r="0.5" fill="white" />
      <circle cx="15" cy="30" r="0.5" fill="white" />
      <path d="M 95 20 Q 85 20 85 30 Q 85 40 95 40" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="89" cy="30" r="0.5" fill="white" />
      <circle cx="85" cy="30" r="0.5" fill="white" />
      <rect x="2" y="26" width="3" height="8" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="95" y="26" width="3" height="8" fill="none" stroke="white" stroke-width="0.5" />
    </svg>
    <svg v-else viewBox="0 0 60 100" class="w-full h-full bg-blue-500">
      <rect x="0" y="0" width="60" height="100" fill="#3b82f6" />
      <rect x="5" y="5" width="50" height="90" fill="none" stroke="white" stroke-width="0.5" />
      <line x1="5" y1="50" x2="55" y2="50" stroke="white" stroke-width="0.5" />
      <circle cx="30" cy="50" r="6" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="30" cy="50" r="0.5" fill="white" />
      <path d="M 20 5 Q 20 15 30 15 Q 40 15 40 5" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="30" cy="11" r="0.5" fill="white" />
      <circle cx="30" cy="15" r="0.5" fill="white" />
      <path d="M 20 95 Q 20 85 30 85 Q 40 85 40 95" fill="none" stroke="white" stroke-width="0.5" />
      <circle cx="30" cy="89" r="0.5" fill="white" />
      <circle cx="30" cy="85" r="0.5" fill="white" />
      <rect x="26" y="2" width="8" height="3" fill="none" stroke="white" stroke-width="0.5" />
      <rect x="26" y="95" width="8" height="3" fill="none" stroke="white" stroke-width="0.5" />
    </svg>
  </template>

  <!-- BASKETBALL -->
  <template v-else-if="sport === 'basketball'">
    <svg v-if="orientation === 'landscape'" viewBox="0 0 100 60" class="w-full h-full bg-orange-100">
      <rect x="0" y="0" width="100" height="60" fill="#ffedd5" />
      <rect x="5" y="5" width="90" height="50" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <line x1="50" y1="5" x2="50" y2="55" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="50" cy="30" r="6" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <rect x="5" y="22" width="15" height="16" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="20" cy="30" r="6" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <path d="M 5 10 A 25 25 0 0 1 5 50" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <rect x="80" y="22" width="15" height="16" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <path d="M 95 10 A 25 25 0 0 0 95 50" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="10" cy="30" r="1" stroke="#ea580c" stroke-width="0.5" fill="none"/>
      <circle cx="90" cy="30" r="1" stroke="#ea580c" stroke-width="0.5" fill="none"/>
    </svg>
    <svg v-else viewBox="0 0 60 100" class="w-full h-full bg-orange-100">
      <rect x="0" y="0" width="60" height="100" fill="#ffedd5" />
      <rect x="5" y="5" width="50" height="90" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <line x1="5" y1="50" x2="55" y2="50" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="30" cy="50" r="6" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <rect x="22" y="5" width="16" height="15" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="30" cy="20" r="6" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <path d="M 10 5 A 25 25 0 0 0 50 5" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="30" cy="10" r="1" stroke="#ea580c" stroke-width="0.5" fill="none"/>
      <rect x="22" y="80" width="16" height="15" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <path d="M 10 95 A 25 25 0 0 1 50 95" fill="none" stroke="#ea580c" stroke-width="0.5" />
      <circle cx="30" cy="90" r="1" stroke="#ea580c" stroke-width="0.5" fill="none"/>
    </svg>
  </template>

  <!-- VOLLEYBALL -->
  <template v-else-if="sport === 'volleyball'">
    <svg v-if="orientation === 'landscape'" viewBox="0 0 100 60" class="w-full h-full bg-orange-300">
      <rect x="0" y="0" width="100" height="60" fill="#fdba74" />
      <rect x="15" y="10" width="70" height="40" fill="#fb923c" stroke="white" stroke-width="0.5" />
      <line x1="50" y1="5" x2="50" y2="55" stroke="white" stroke-width="1" stroke-dasharray="1 1" />
      <line x1="50" y1="10" x2="50" y2="50" stroke="white" stroke-width="0.5" />
      <line x1="38" y1="10" x2="38" y2="50" stroke="white" stroke-width="0.5" />
      <line x1="62" y1="10" x2="62" y2="50" stroke="white" stroke-width="0.5" />
    </svg>
    <svg v-else viewBox="0 0 60 100" class="w-full h-full bg-orange-300">
      <rect x="0" y="0" width="60" height="100" fill="#fdba74" />
      <rect x="10" y="15" width="40" height="70" fill="#fb923c" stroke="white" stroke-width="0.5" />
      <line x1="5" y1="50" x2="55" y2="50" stroke="white" stroke-width="1" stroke-dasharray="1 1" />
      <line x1="10" y1="50" x2="50" y2="50" stroke="white" stroke-width="0.5" />
      <line x1="10" y1="38" x2="50" y2="38" stroke="white" stroke-width="0.5" />
      <line x1="10" y1="62" x2="50" y2="62" stroke="white" stroke-width="0.5" />
    </svg>
  </template>
</template>
