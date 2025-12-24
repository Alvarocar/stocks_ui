<script setup lang="ts">

  interface Props {
    state: 'up' | 'down'
    size: number
  }
  
  import { useAttrs } from 'vue'
  import { VsxIcon } from 'vue-iconsax'

  const props = defineProps<Props>()
  const attrs = useAttrs()
</script>

<template>
  <div
    role="img"
    class="rounded-full inline-block p-1"
    :class="state === 'up' ? 'bg-green-500' : 'bg-red-500'"
    :aria-label="state === 'up' ? 'Growth is up': 'Growth is down'"
    v-bind="attrs"
  >
    <VsxIcon
      :iconName="state === 'up' ? 'ArrowUp2' : 'ArrowDown2'"
      :size="size"
      color="#FFF"
      type="bold"
    />
  </div>
</template>