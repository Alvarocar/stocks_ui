<script setup lang="ts">
import Header from '@/modules/shared/components/Header.vue';
import Title from '@/modules/shared/components/Title.vue';
import { stockActionES, stockRatingES } from '@/modules/shared/constants/i18n.constants';
import { StocksRepositoryInstance } from '@/modules/shared/repositories/stocks.respository';
import { formatToCurrency } from '@/modules/shared/utils/string.util';
import { useQuery } from '@pinia/colada';
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import StockChart from '../components/StockChart.vue';

type TTargetState = 'up' | 'down' | 'idle';

const route = useRoute()

const ticker = (route.params.ticker as string).toUpperCase();

const { state } = useQuery(() => ({
  key: ['stock-detail', ticker],
  query: () => StocksRepositoryInstance.getOne(ticker)
}));

const targetState = computed((): TTargetState => {
  if (!state.value || !state.value.data) return 'idle'
  if (state.value.data.targetTo === state.value.data.targetFrom) return 'idle'
  return state.value.data.targetTo < state.value.data.targetFrom ? 'down' : 'up';
})

const actionColorMap = {
  'downgraded by':  { bg: 'bg-red-100', text: 'text-danger' },
  'target lowered by': { bg: 'bg-red-100', text: 'text-danger' },
  'upgraded by': { bg: 'bg-green-100', text: 'text-success' },
  'target raised by': { bg: 'bg-green-100', text: 'text-success' },
  'initiated by': { bg: 'bg-blue-100', text: 'text-blue-info' },
  'target set by': { bg: 'bg-blue-100', text: 'text-blue-info' },
  'reiterated by': { bg: 'bg-gray-100', text: 'text-gray-700' },
}

const actionClasses = computed(() => {
  const action = state.value?.data?.action
  if (!action) return ''
  const color = actionColorMap[action] || { bg: 'bg-gray-100', text: 'text-gray-700' }
  return `${color.bg} ${color.text}`
})

</script>

<template>
  <Header></Header>
  <template v-if="state.data">
    <main class="mx-auto max-w-6xl px-6 py-6 space-y-6">

      <header class="space-y-2">
        <div class="flex items-center gap-3">
          <h1 class="text-2xl font-semibold text-gray-900">
            {{ state.data.companyName }} <span class="text-gray-500">({{ state.data.symbol }})</span>
          </h1>

          <span class="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium" :class="actionClasses">
            {{ stockActionES[state.data.action] }}
          </span>
        </div>

        <p class="text-sm text-gray-500">
          Última actualización: {{ new Date(state.data.time).toLocaleDateString('es-CO', {
            year: 'numeric', month:
              'long', day: 'numeric' }) }}
        </p>
      </header>

      <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div class="space-y-6">

          <div class="rounded-lg border border-border bg-white p-5">
            <p class="text-sm text-gray-500">
              Retroalimentación del analista
            </p>
            <p class="mt-1 text-lg font-semibold text-text-primary">
              {{ stockRatingES[state.data.ratingTo] }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-4">

            <div class="rounded-lg border border-border bg-white p-5">
              <p class="text-sm font-medium text-text-secondary">
                Antes
              </p>

              <div class="mt-4 space-y-2">
                <div>
                  <p class="text-xs text-gray-500">
                    Retroalimentación
                  </p>
                  <p class="font-medium">
                    {{ stockRatingES[state.data.ratingFrom] }}
                  </p>
                </div>

                <div>
                  <p class="text-xs text-gray-500">
                    Precio objetivo
                  </p>
                  <p class="text-lg font-semibold">
                    {{ formatToCurrency(state.data.targetFrom) }}
                  </p>
                </div>
              </div>
            </div>

            <div class="rounded-lg border border-border bg-white p-5">
              <p class="text-sm font-medium text-text-secondary">
                Ahora
              </p>

              <div class="mt-4 space-y-2">
                <div>
                  <p class="text-xs text-gray-500">
                    Retroalimentación
                  </p>
                  <p class="font-medium">
                    {{ stockRatingES[state.data.ratingTo] }}
                  </p>
                </div>

                <div>
                  <p class="text-xs text-gray-500">
                    Precio objetivo
                  </p>
                  <p class="text-lg font-semibold " :class="{
                    'text-danger': targetState === 'down',
                    'text-success': targetState === 'up'
                  }">
                    {{ formatToCurrency(state.data.targetTo) }}
                    <template v-if="targetState === 'down'">
                      <span class="text-sm">↓</span>
                    </template>
                    <template v-else-if="targetState === 'up'">
                      <span class="text-sm">↑</span>
                    </template>
                    <template v-else></template>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <StockChart :target-from="state.data.targetFrom" :target-to="state.data.targetTo"
          :rating-to="state.data.ratingTo" :rating-from="state.data.ratingFrom" />
      </section>
    </main>
  </template>
</template>