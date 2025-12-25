<script setup lang="ts">
  import type { ButtonHTMLAttributes } from 'vue'
  import GrowthBadge from '@/modules/shared/components/GrowthBadge.vue';
  import { formatToCurrency } from '@/modules/shared/utils/string.util'
  
  interface Props extends /* @vue-ignore */ Omit<ButtonHTMLAttributes, 'title'> {
    symbol: string
    targetFrom: number
    targetTo: number
    companyName: string
  }
  const props = defineProps<Props>();
   
  const state = props.targetFrom < props.targetTo ? 'up' : 'down';
  </script>

<template>
  <a 
    :title="companyName"
    class="flex border-border border-2 align-middle rounded px-4 py-2 bg-surface-alt text-text-primary hover:brightness-95 hover:cursor-pointer transition-colors">
    <GrowthBadge class="self-center" :state :size="16" />
    <div class="inline-flex flex-col text-left ml-2 mr-4">
      <span class="font-semibold">{{props.symbol}}</span>
      <p>
        <span>{{formatToCurrency(props.targetFrom)}}</span> / <span :class="state === 'up' ? 'text-success' : 'text-danger'">{{formatToCurrency(props.targetTo)}}</span></p>
    </div>
  </a>
</template>