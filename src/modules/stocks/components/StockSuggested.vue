<script setup lang="ts">
import StockChip from './StockChip.vue';
import { useQuery } from '@pinia/colada';
import { StocksRepositoryInstance } from '@/modules/shared/repositories/stocks.respository';

const { data: stocks } = useQuery({
  key: ['stock-recommendations'],
  query: () => StocksRepositoryInstance.getRecommendations(),
})

</script>

<template>
  <template v-if="stocks">
    <section class="relative py-4 flex flex-col justify-center overflow-hidden">
      <div class="absolute w-full h-full backdrop-opacity-80"></div>
      <section class="carousel max-h-fit relative mx-auto flex overflow-x-auto">
        <ul class="group flex items-center justify-center gap-4 pr-4" role="list">
          <StockChip v-for="(stock, index) in stocks" :key="index" class="shrink-0 grow-0 basis-16 min-w-max p-4" role="listitem" :symbol="stock.symbol"
            :target-from="stock.targetFrom" :target-to="stock.targetTo" :company-name="stock.companyName" />
        </ul>
        <ul aria-hidden class="group flex items-center justify-center gap-4 pr-4" role="list">
          <StockChip v-for="(stock, index) in stocks" :key="index" class="shrink-0 grow-0 basis-16 min-w-max p-4" role="listitem" :symbol="stock.symbol"
            :target-from="stock.targetFrom" :target-to="stock.targetTo" :company-name="stock.companyName" />
        </ul>
      </section>
    </section>
  </template>
</template>

<style scoped>

.carousel::-webkit-scrollbar {
  display: none;
}

.group {
  animation: spin 30s infinite linear;
  animation-play-state: running;
}

.carousel:hover>.group {
  animation-play-state: paused;
}

@keyframes spin {
  from {
    translate: 0;
  }

  to {
    translate: -100%;
  }
}
</style>