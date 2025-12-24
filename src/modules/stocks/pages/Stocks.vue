<script setup lang="ts">
  import StockChip from '../components/StockChip.vue';
</script>

<template>
  <h1 class="text-2xl text-text-primary">Stocks</h1>
  <StockChip symbol="RMTI" :target-from="3" :target-to="3.2" company-name="Rockwell Medical" />
</template>
