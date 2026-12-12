<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <UFooter>
    <template #left>
      <p class="text-muted text-sm">
        Copyright © {{ currentYear }} CralpCode
      </p>
    </template>

    <template #right>
      <UButton
        icon="i-simple-icons-github"
        color="neutral"
        variant="ghost"
        to="https://github.com/CralpCode"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
      />
      <UButton
        icon="i-simple-icons-linkedin"
        color="neutral"
        variant="ghost"
        to="https://www.linkedin.com/in/carlos-l%C3%B3pez-2402447b/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
      />
      <UButton
        icon="i-simple-icons-codepen"
        color="neutral"
        variant="ghost"
        to="https://codepen.io/CRALPCODE"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="CodePen"
      />
      <UButton
        icon="i-lucide-mail"
        color="neutral"
        variant="ghost"
        to="#contactame"
        aria-label="Ir al formulario de contacto"
      />
    </template>
  </UFooter>
</template>
