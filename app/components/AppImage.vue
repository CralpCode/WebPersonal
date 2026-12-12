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

const imgRef = ref<HTMLImageElement | null>(null)
const isLoading = ref(true)
const hasError = ref(false)

function checkLoaded() {
  if (imgRef.value && imgRef.value.complete && imgRef.value.naturalWidth > 0) {
    isLoading.value = false
    hasError.value = false
  }
}

function onLoad() {
  isLoading.value = false
  hasError.value = false
}

function onError() {
  isLoading.value = false
  hasError.value = true
}

onMounted(() => {
  checkLoaded()
})

watch(() => props.src, () => {
  hasError.value = false
  isLoading.value = true
  nextTick(() => {
    checkLoaded()
  })
})
</script>

<template>
  <div class="relative w-full h-full bg-gray-100 dark:bg-neutral-900">
    <USkeleton
      v-if="isLoading"
      class="absolute inset-0 w-full h-full rounded-none z-10"
    />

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
      ref="imgRef"
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      referrerpolicy="no-referrer"
      :class="[
        imgClass,
        isLoading ? 'opacity-0' : 'opacity-100'
      ]"
      class="transition-opacity duration-300 ease-in-out block"
      @load="onLoad"
      @error="onError"
    >
  </div>
</template>
