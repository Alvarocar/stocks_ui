<script setup lang="ts">
import Input from '@/modules/shared/components/form/Input.vue';

</script>

<template>
  <form>
    <div class="flex flex-col items-start">
      <label for="search-by-symbol" class="text-text-secondary">Buscar por Ticket</label>
      <Input id="search-by-symbol" class="bg-surface-alt focus-visible:bg-surface-alt" />
    </div>
    <div class="flex flex-col items-start">
      <label for="search-by-company" class="text-text-secondary">Buscar por Compañía</label>
      <Input id="search-by-company" class="bg-surface-alt focus-visible:bg-surface-alt" />
    </div>
    <div class="flex flex-col items-start">
      <label for="search-by-action" class="text-text-secondary">Buscar por Recomendación</label>
      <select id="search-by-action" class="bg-surface-alt focus-visible:bg-surface-alt border-b-1 rounded-t-md focus-visible:outline-0 p-2 rounded">
        <option>Comprar</option>
        <option>Vender</option>
        <option>Mantener</option>
      </select>
    </div>
  </form>
</template>