<template>
  <section class="w-full max-w-6xl mx-auto px-4 py-10">
    <div
      class="p-6 md:p-10 flex flex-col items-center justify-center w-full bg-linear-to-br from-green-400/20 to-slate-800/20 backdrop-blur-sm rounded-3xl border border-white/10"
    >
      <MotionGroup
        preset="slideVisibleBottom"
        :duration="600"
      >
        <SvgoCralpCodeEmoji
          class="w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 rounded-full object-contain border-6 border-green-400/30 dark:border-green-500/30 shadow-2xl bg-white/5"
        />
      </MotionGroup>
      <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mt-6">
        Carlos López
      </h2>
      <p class="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 text-center mt-2">
        Estudiante de Ingeniería en Ciencias y Sistemas.
      </p>
      <MotionGroup
        preset="slideVisibleBottom"
        :duration="200"
      >
        <div class="w-full mt-2">
          <Experiencia />
        </div>
      </MotionGroup>
    </div>
  </section>
</template>
