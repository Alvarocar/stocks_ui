import { ref, type Ref } from "vue";
import { defineStore } from "pinia";
import type { IStock } from "../types/stock";

export const useStocksStore = defineStore('stocks', () => {
    const stocks = ref<IStock[]>([]);
  
    function replace(newStocks: IStock[]) {
      stocks.value = newStocks;
    }
  
    function append(moreStocks: IStock[]) {
      stocks.value = [...stocks.value, ...moreStocks];
    }
    return { stocks, replace, append }
});