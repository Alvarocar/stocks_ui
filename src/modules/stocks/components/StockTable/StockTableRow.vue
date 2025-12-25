<script setup lang="ts">
import { formatToCurrency } from '@/modules/shared/utils/string.util';

  interface Props {
    symbol: string;
    companyName: string;
    targetFrom: number;
    targetTo: number;
    action: string;
    ratingTo: string;
  }
  

  const props = defineProps<Props>();
</script>

<template>
  <div role="row" class="flex border-b border-border py-2">
    <!-- Ticker -->
    <div role="cell" class="flex-1 basis-1/6 text-left">
      {{props.symbol}}
    </div>
    <!-- Company -->
    <div role="cell" class="flex-1 basis-1/4 text-left">
      {{props.companyName}}
    </div>
    <!-- Value Change -->
    <div role="cell" class="flex-1 basis-1/4 text-left">
      {{ props.action }}
    </div>
    <!-- Target From / To -->
    <div role="cell" class="flex-1 basis-1/6 text-left">
      <span>{{formatToCurrency(props.targetFrom)}}</span> / <span>{{formatToCurrency(props.targetTo)}} </span>
    </div>
    <!-- Recommendation -->
    <div role="cell" class="flex-1 basis-1/6 text-left">
      {{props.ratingTo}}
    </div>
  </div>
</template>