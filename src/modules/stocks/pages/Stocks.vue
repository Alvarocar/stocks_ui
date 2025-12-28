<script setup lang="ts">
import { ref, watch } from 'vue';
import { useQuery } from '@pinia/colada';
import Title from '@/modules/shared/components/Title.vue';
import Footer from '@/modules/shared/components/Footer.vue';
import Header from '@/modules/shared/components/Header.vue';
import { StocksRepositoryInstance } from '@/modules/shared/repositories/stocks.respository';
import StockTable from '../components/StockTable/StockTable.vue';
import { useStockFilters } from '../hooks/useStockFilters.hook';
import StockSuggested from '../components/StockSuggested.vue';
import StockFilters from '../components/StockFilters.vue';
import StockBanner from '../components/StockBanner.vue';
import { useStocksStore } from '../store/stocks.store';

const { stocksQuery } = useStockFilters();
const cursor = ref<number | undefined>(undefined);

const store = useStocksStore()

const { state, isLoading, isPending, refetch } = useQuery({
  key: ['stocks', stocksQuery.value, cursor],
  query: async () => {
    const response = await StocksRepositoryInstance.get({ ...stocksQuery.value, cursor: cursor.value })
    store.append(response.data)
    return response
  },
  staleTime: Infinity,
})

function handleLoadMore() {
  if (isLoading.value) return
  if (!state.value.data?.has_more) return
  cursor.value = state.value.data.next_page ?? undefined
  refetch()
}


watch(
  () => stocksQuery.value,
  () => {
    cursor.value = undefined
    store.replace([])
    refetch()
  }
)

</script>

<template>
  <Header></Header>
  <StockBanner />
  <article class="py-8">
    <Title :level="2" class="ml-5">Acciones populares</Title>
    <StockSuggested />
  </article>
  <main class="flex flex-wrap pb-6">
    <aside class="w-full flex-none md:flex-1 p-6 flex flex-col items-end">
      <StockFilters />
    </aside>
    <section class="w-full flex-3">
      <Title :level="2">Todas las acciones</Title>
      <template v-if="!isPending">
        <StockTable @load-more="handleLoadMore" :stocks="store.stocks" :more-data="state.data?.has_more" />
      </template>
      <template v-else>
        <div role="status" class="animate-pulse flex flex-col gap-4">
          <div v-for="value in 10" :key="value" class="h-8 rounded-sm bg-gray-300 w-full px-4"></div>
        </div>
      </template>
    </section>
  </main>
  <Footer></Footer>
</template>
