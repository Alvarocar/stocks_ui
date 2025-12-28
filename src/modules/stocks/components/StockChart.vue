<!-- filepath: stocks_ui/src/modules/stocks/components/StockChart.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { stockRatingES } from '@/modules/shared/constants/i18n.constants'

const props = defineProps<{
  targetFrom: number
  targetTo: number
  ratingFrom: string
  ratingTo: string
}>()

const priceChange = computed(() => props.targetTo - props.targetFrom)
const percentChange = computed(() =>
  props.targetFrom === 0 ? 0 : ((props.targetTo - props.targetFrom) / props.targetFrom) * 100
)
const ratingFromES = computed(() => stockRatingES[props.ratingFrom] || props.ratingFrom)
const ratingToES = computed(() => stockRatingES[props.ratingTo] || props.ratingTo)

const recommendationChanged = computed(() => props.ratingFrom !== props.ratingTo)

const chartPoints = computed(() => {
  if (priceChange.value > 0) return '0,120 150,80 300,40'
  if (priceChange.value < 0) return '0,40 150,80 300,120'
  return '0,80 150,80 300,80'
})
</script>

<template>
  <div class="rounded-lg border border-border bg-white p-5">
    <p class="text-sm font-medium text-gray-500 mb-4">
      Evolución del precio
    </p>

    <div class="flex items-center justify-center h-64 rounded-md bg-gray-50">
      <svg width="100%" height="100%" viewBox="0 0 300 150">
        <polyline
          fill="none"
          :stroke="priceChange > 0 ? '#22c55e' : priceChange < 0 ? '#ef4444' : '#6366f1'"
          stroke-width="3"
          :points="chartPoints"
        />
        <line x1="0" y1="80" x2="300" y2="80" stroke="#9ca3af" stroke-dasharray="4" />
      </svg>
    </div>

    <p class="mt-4 text-sm text-gray-600">
      El precio objetivo fue
      <strong>
        {{ priceChange > 0 ? 'aumentado' : priceChange < 0 ? 'reducido' : 'mantenido' }}
        {{ Math.abs(percentChange).toFixed(1) }}%
      </strong>
      <template v-if="recommendationChanged">
        , y la recomendación cambió de
        <strong>{{ ratingFromES }}</strong>
        a
        <strong>{{ ratingToES }}</strong>.
      </template>
      <template v-else>
        , manteniendo la recomendación de
        <strong>{{ ratingToES }}</strong>.
      </template>
    </p>
  </div>
</template>