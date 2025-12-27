<script setup lang="ts">
import { onMounted, onUnmounted, onWatcherCleanup, useTemplateRef, watch } from 'vue';
import type { IStock } from '../../types/stock';
import StockTableRow from './StockTableRow.vue';
import StockTableHeader from './StockTableHeader.vue';

interface Props {
  stocks: IStock[]
  moreData?: boolean
}

interface Emits {
  loadMore: []
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();
const loadMoreEl = useTemplateRef<HTMLDivElement>("loadMore");

watch(loadMoreEl, (el) => {
  if (!el) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        emit('loadMore')
      }
    },
    {
      rootMargin: '300px',
      threshold: [0],
    },
  )
  observer.observe(el)
  onWatcherCleanup(() => {
    observer.disconnect()
  })
})

</script>

<template>
  <div role="table">
    <StockTableHeader />
    <StockTableRow v-for="stock in props.stocks" :key="stock.id" :symbol="stock.symbol"
      :company-name="stock.companyName" :action="stock.action" :target-from="stock.targetFrom"
      :target-to="stock.targetTo" :rating-to="stock.ratingTo" />
    <p v-if="props.moreData" ref="loadMore">Cargando más...</p>
  </div>
</template>