<script setup lang="ts">
import { ref } from 'vue';
import StockChip from './StockChip.vue';

const stocks = ref([
  { symbol: 'AAPL', targetFrom: 150, targetTo: 170, companyName: 'Apple Inc.' },
  { symbol: 'GOOGL', targetFrom: 2800, targetTo: 2750, companyName: 'Alphabet Inc.' },
  { symbol: 'AMZN', targetFrom: 3400, targetTo: 3500, companyName: 'Amazon.com, Inc.' },
  { symbol: 'MSFT', targetFrom: 300, targetTo: 310, companyName: 'Microsoft Corporation' },
  { symbol: 'TSLA', targetFrom: 700, targetTo: 680, companyName: 'Tesla, Inc.' },
  { symbol: 'NFLX', targetFrom: 550, targetTo: 600, companyName: 'Netflix, Inc.' },
  { symbol: 'FB', targetFrom: 350, targetTo: 340, companyName: 'Meta Platforms, Inc.' },
]);

</script>

<template>
  <section class="relative py-4 flex flex-col justify-center overflow-hidden">
    <div class="absolute w-full h-full backdrop-opacity-80" ></div>
    <section class="carousel">
        <ul class="group" role="list">
          <StockChip v-for="(stock, index) in stocks" :key="index" class="card" role="listitem" :symbol="stock.symbol"
            :target-from="stock.targetFrom" :target-to="stock.targetTo" :company-name="stock.companyName" />
        </ul>
        <ul aria-hidden class="group" role="list">
          <StockChip v-for="(stock, index) in stocks" :key="index" class="card" role="listitem" :symbol="stock.symbol"
            :target-from="stock.targetFrom" :target-to="stock.targetTo" :company-name="stock.companyName" />
        </ul>
      </section>
  </section>
</template>

<style scoped>
.carousel {
  position: relative;
  margin: 0 auto;
  display: flex;
  overflow-x: auto;
}

.carousel::-webkit-scrollbar {
  display: none;
}

.group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1em;
  animation: spin 15s infinite linear;
  padding-right: 1em;
  animation-play-state: running;
}

.carousel:hover>.group {
  animation-play-state: paused;
}

.card {
  flex: 0 0 5em;
  min-width: max-content;
  padding: 1em;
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