<script setup lang="ts">
  interface Props {
    symbol: string
    targetFrom: number
    targetTo: number
    companyName: string
  }

import GrowthBadge from '@/modules/shared/components/GrowthBadge.vue';
import { formatToCurrency } from '@/modules/shared/utils/string.util'

const props = defineProps<Props>();
</script>

<template>
  <button :title="companyName" class="flex align-middle rounded px-4 py-2 bg-primary text-white hover:opacity-90 transition-colors">
    <GrowthBadge class="self-center" :state="props.targetFrom < props.targetTo ? 'up' : 'down'" :size="16" />
    <div class="inline-flex flex-col text-left ml-2 mr-4">
      <span>RMTI</span>
      <span>{{formatToCurrency(props.targetFrom)}} / {{formatToCurrency(props.targetTo)}}</span>
    </div>
  </button>
</template>