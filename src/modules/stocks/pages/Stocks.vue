<script setup lang="ts">
import Header from '@/modules/shared/components/Header.vue';
import Title from '@/modules/shared/components/Title.vue';
import StockBanner from '../components/StockBanner.vue';
import StockSuggested from '../components/StockSuggested.vue';
import Footer from '@/modules/shared/components/Footer.vue';
import StockTable from '../components/StockTable/StockTable.vue';
import StockFilters from '../components/StockFilters.vue';
import { useQuery } from '@pinia/colada';
import { StocksRepositoryInstance } from '@/modules/shared/repositories/stocks.respository';

const { isLoading, state } = useQuery({
  key: ['stocks'],
  query: () => StocksRepositoryInstance.get({})
})
</script>

<template>
  <Header placeholder-search="Busca una acción"></Header>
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
      <template v-if="state.data">
        <StockTable :stocks="state.data.data" />
      </template>
    </section>
  </main>
  <Footer></Footer>
</template>
