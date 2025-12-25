<script setup lang="ts">
  import type { HTMLAttributes } from 'vue'
  import { VsxIcon } from 'vue-iconsax'
  
    interface Props extends /* @vue-ignore */ Omit<HTMLAttributes, 'aria-label' | 'role'> {
      state: 'up' | 'down'
      size: number
    }

  const { state, size } = defineProps<Props>()
</script>

<template>
  <div
    role="img"
    class="rounded-full inline-block p-1"
    :class="state === 'up' ? 'bg-green-500' : 'bg-red-500'"
    :aria-label="state === 'up' ? 'Growth is up': 'Growth is down'"
  >
    <VsxIcon
      :iconName="state === 'up' ? 'ArrowUp2' : 'ArrowDown2'"
      :size="size"
      color="#FFF"
      type="bold"
    />
  </div>
</template>