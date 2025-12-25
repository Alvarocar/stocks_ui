<script setup lang="ts">
import type { IStock } from '../../types/stock';
import StockTableHeader from './StockTableHeader.vue';
import StockTableRow from './StockTableRow.vue';
  
interface Props {
  stocks: IStock[]
}

  const props = defineProps<Props>();
</script>

<template>
  <StockTableHeader />
  <StockTableRow
    v-for="stock in props.stocks"
    :key="stock.id"
    :symbol="stock.symbol"
    :company-name="stock.companyName"
    :action="stock.action"
    :target-from="stock.targetFrom"
    :target-to="stock.targetTo"
    :rating-to="stock.ratingTo"
    />
</template>