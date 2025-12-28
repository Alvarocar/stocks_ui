import { computed } from "vue"
import type { IStockParams } from "../types/stock"
import { useRoute, useRouter, type LocationQuery } from "vue-router"
import { useStocksStore } from "../store/stocks.store"

const filtersKeys = [
  "company",
  "symbol",
  "action",
  "rating_to",
  "limit"
] as (keyof IStockParams)[]

export const useStockFilters = () => {

  const route = useRoute();
  const router = useRouter();
  const { replace } = useStocksStore();
  
  const stockFilters = computed<Partial<IStockParams>>(() => {
    const filters: Partial<IStockParams> = {}
    filtersKeys.forEach((key) => {
      const value = route.query[key]
      if (value) {
        //@ts-ignore
        filters[key] = Array.isArray(value) ? value[0] : value
      }
    })
    return filters
  })

  function setFilters(query: Partial<IStockParams>) {
    const currentQuery = Object.fromEntries(Object.entries(route.query).filter(([key]) => !filtersKeys.includes(key as keyof IStockParams)));
    router.push({
      query: {
        ...currentQuery,
        ...query,
        cursor: undefined,
      }
    })
    replace([]);
  }

  function clearFilters() {
    router.push({
      query: Object.fromEntries(Object.entries(route.query)
      .filter(([key]) => !filtersKeys.includes(key as keyof IStockParams)))
    })
  }

  return { stocksQuery: stockFilters, setFilters, clearFilters }
}