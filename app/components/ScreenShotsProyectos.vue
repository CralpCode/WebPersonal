<script setup lang="ts">
const config = useRuntimeConfig()
const getImageUrl = (path: string) => {
  if (path.startsWith('http')) return path
  const cleanPath = path.startsWith('/') ? path.substring(1) : path
  return `${config.app.baseURL}${cleanPath}`
}

const columns = [
  {
    id: 'col-1',
    reverse: true,
    visibilityClass: 'hidden md:flex',
    items: [
      { src: '/images/CalculadoraJs.webp', alt: 'Captura Calculadora Web' },
      { src: '/images/proyecto2.webp', alt: 'Captura Proyecto Web' },
      { src: '/images/proyecto3.webp', alt: 'Captura Proyecto Frontend' },
      { src: '/images/PokedexReact.webp', alt: 'Captura Pokédex App React' }
    ]
  },
  {
    id: 'col-2',
    reverse: false,
    visibilityClass: 'flex',
    items: [
      { src: '/images/GraFiles.webp', alt: 'Captura GraFiles' },
      { src: '/images/portafolio1.webp', alt: 'Captura Primer Portafolio' },
      { src: '/images/PascalCompiler.webp', alt: 'Captura Compilador Pascal' },
      { src: '/images/DamasyHanoi.webp', alt: 'Captura Colección Juegos Java' },
      { src: '/images/CajaMeteorologica.webp', alt: 'Captura Estación Meteorológica' }
    ]
  },
  {
    id: 'col-3',
    reverse: true,
    visibilityClass: 'hidden md:flex',
    items: [
      { src: '/images/Notas.webp', alt: 'Captura App de Notas FullStack' },
      { src: '/images/Laberinto.webp', alt: 'Captura Juego de Laberinto' },
      { src: '/images/Solitario.webp', alt: 'Captura Solitario en Consola' },
      { src: '/images/FeriaTecnologicaBioplastico.webp', alt: 'Captura Web Feria Tecnológica' },
      { src: '/images/Empleos.webp', alt: 'Captura Sistema de Empleos IPC2' }
    ]
  },
  {
    id: 'col-4',
    reverse: false,
    visibilityClass: 'hidden xl:flex',
    items: [
      { src: '/images/TravelMap.webp', alt: 'Captura TravelMapGT' },
      { src: '/images/SucursalVideoJuegos.webp', alt: 'Captura Gestión BD Videojuegos' },
      { src: '/images/PruebaTecnica.webp', alt: 'Captura Prueba Técnica E-Commerce' },
      { src: '/images/ChatMongo.webp', alt: 'Captura Chat Backend & MongoDB' }
    ]
  }
]
</script>

<template>
  <div class="w-full max-w-6xl mx-auto px-4">
    <div class="relative w-full h-[300px] md:h-[340px] bg-muted overflow-hidden rounded-2xl border border-default">
      <ClientOnly>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="flex items-center justify-center gap-5 transform-3d rotate-x-55 rotate-y-0 rotate-z-30">
            <UMarquee
              v-for="col in columns"
              :key="col.id"
              pause-on-hover
              :reverse="col.reverse"
              orientation="vertical"
              :overlay="false"
              :ui="{
                root: `${col.visibilityClass} [--duration:40s] w-[280px] sm:w-[320px] lg:w-[340px] h-[900px] shrink-0`
              }"
            >
              <img
                v-for="item in col.items"
                :key="item.src"
                :src="getImageUrl(item.src)"
                width="340"
                height="191"
                loading="lazy"
                decoding="async"
                :alt="item.alt"
                class="aspect-video border border-default rounded-lg bg-white object-cover"
              >
            </UMarquee>
          </div>
        </div>
      </ClientOnly>

      <div
        class="pointer-events-none absolute inset-0 bg-linear-to-r from-background/50 via-transparent to-background/50"
        aria-hidden="true"
      />
    </div>
  </div>
</template>
