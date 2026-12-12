<script setup lang="ts">
import { techConfig } from '@/utils/techConfig'

const experiencia = ref([
  {
    rol: 'Desarrollador Back-end',
    compania: 'Hyperreality Company',
    tipo: 'Prácticas',
    fecha: 'Jun. 2025 - Sep. 2025',
    ubicacion: 'Guatemala (Remoto)',
    descripcion: 'Desarrollo de API RESTful para MVP usando NestJS y MongoDB. Implementación de lógica de negocio del servidor y endpoints clave.',
    stack: ['NestJS', 'MongoDB', 'RESTAPI']
  }
])

const educacion = ref([
  {
    titulo: 'Universidad de San Carlos, Centro Universitario de Occidente',
    institucion: 'Facultad de Ingeniería',
    tipo: 'Ingeniería en Ciencias y Sistemas',
    fecha: 'Feb. 2020 - Actualidad',
    ubicacion: 'Guatemala, Quetzaltenango',
    descripcion: 'Formación sólida en fundamentos de ciencias de la computación e ingeniería de software. A lo largo de la carrera he desarrollado desde compiladores completos y sistemas concurrentes en C hasta aplicaciones web fullstack con Java EE (JSP/Servlets, JDBC) y Angular, así como sistemas transaccionales complejos con Spring Boot y PostgreSQL, aplicando principios de arquitectura para construir soluciones robustas y escalables.',
    stack: ['Java', 'C', 'JSP', 'Servlets', 'JDBC', 'JFLEX', 'JCUP', 'Angular', 'Vue', 'SpringBoot', 'NestJS', 'MongoDB', 'MySQL', 'PostgreSQL', 'Oracle', 'RESTAPI']
  }
])
</script>

<template>
  <div class="w-full max-w-5xl mx-auto py-8 px-2 sm:px-4">
    <h2
      class="text-2xl sm:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-linear-to-r from-green-400 to-blue-600"
    >
      Experiencia Laboral
    </h2>

    <div class="space-y-6">
      <div
        v-for="job in experiencia"
        :key="job.rol + job.compania"
        class="group relative p-5 sm:p-6 bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500/30 transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div
          class="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none"
        />

        <div class="relative flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h3 class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {{ job.rol }}
            </h3>

            <div class="flex flex-wrap items-center gap-2 mt-1 text-sm">
              <span class="font-medium text-blue-600 dark:text-blue-400">{{ job.compania }}</span>
              <span class="text-gray-300 dark:text-gray-700">•</span>
              <span class="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <UIcon
                  name="i-lucide-map-pin"
                  class="w-3.5 h-3.5"
                />
                {{ job.ubicacion }}
              </span>
            </div>
          </div>

          <div class="flex flex-row sm:flex-col items-center sm:items-end gap-2 text-right">
            <UBadge
              :label="job.tipo"
              color="primary"
              variant="subtle"
              size="md"
            />
            <span class="text-xs font-mono text-gray-400">{{ job.fecha }}</span>
          </div>
        </div>

        <p class="relative mt-4 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
          {{ job.descripcion }}
        </p>

        <div class="relative mt-4 flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
          <span class="text-xs font-semibold text-gray-500 dark:text-gray-400 self-center mr-1">Stack:</span>
          <span
            v-for="techName in job.stack"
            :key="techName"
            class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium ring-1 ring-inset"
            :class="techConfig[techName]?.class"
          >
            <Icon
              v-if="techConfig[techName]"
              :name="techConfig[techName].icon"
              aria-hidden="true"
              class="w-3.5 h-3.5 bg-current!"
            />
            {{ techName }}
          </span>
        </div>
      </div>
    </div>

    <h2
      class="text-2xl sm:text-3xl font-bold mb-6 mt-12 text-center bg-clip-text text-transparent bg-linear-to-r from-green-400 to-blue-600"
    >
      Educación
    </h2>

    <div class="space-y-6">
      <div
        v-for="education in educacion"
        :key="education.titulo"
        class="group relative p-5 sm:p-6 bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500/30 transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div
          class="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none"
        />

        <div class="relative flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h3 class="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {{ education.titulo }}
            </h3>

            <div class="flex flex-wrap items-center gap-2 mt-1 text-sm">
              <span class="font-medium text-blue-600 dark:text-blue-400">{{ education.institucion }}</span>
              <span class="text-gray-300 dark:text-gray-700">•</span>
              <span class="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <UIcon
                  name="i-lucide-map-pin"
                  class="w-3.5 h-3.5"
                />
                {{ education.ubicacion }}
              </span>
            </div>
          </div>

          <div class="flex flex-col sm:items-end gap-2 text-left sm:text-right">
            <UBadge
              :label="education.tipo"
              color="primary"
              variant="subtle"
              size="md"
            />
            <span class="text-xs font-mono text-gray-400">{{ education.fecha }}</span>
          </div>
        </div>

        <p class="relative mt-4 text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
          {{ education.descripcion }}
        </p>

        <div class="relative mt-4 flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
          <span class="text-xs font-semibold text-gray-500 dark:text-gray-400 self-center mr-1">Stack:</span>
          <span
            v-for="techName in education.stack"
            :key="techName"
            class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium ring-1 ring-inset"
            :class="techConfig[techName]?.class"
          >
            <Icon
              v-if="techConfig[techName]"
              :name="techConfig[techName].icon"
              aria-hidden="true"
              class="w-3.5 h-3.5 bg-current!"
            />
            {{ techName }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
