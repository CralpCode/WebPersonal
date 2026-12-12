<script setup lang="ts">
const props = withDefaults(defineProps<{
  src: string
  alt?: string
  imgClass?: string
  width?: number | string
  height?: number | string
  eager?: boolean
}>(), {
  alt: '',
  imgClass: '',
  eager: false
})

const hasError = ref(false)

function onError() {
  hasError.value = true
}

watch(() => props.src, () => {
  hasError.value = false
})
</script>

<template>
  <div class="relative w-full h-full bg-gray-100 dark:bg-neutral-900">
    <div
      v-if="hasError"
      class="absolute inset-0 flex flex-col items-center justify-center gap-1 text-gray-400 dark:text-gray-500 p-2 text-center"
    >
      <Icon
        name="i-lucide-image-off"
        class="w-7 h-7"
        aria-hidden="true"
      />
      <span class="text-xs">Vista previa no disponible</span>
    </div>

    <img
      v-else
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      referrerpolicy="no-referrer"
      :class="imgClass"
      class="block"
      @error="onError"
    >
  </div>
</template>
