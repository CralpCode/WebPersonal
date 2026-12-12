<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

const config = useRuntimeConfig()
const toast = useToast()
const loading = ref(false)
const cooldownTime = ref(0)
const turnstileToken = ref('')
const turnstileContainer = ref<HTMLElement | null>(null)

let cooldownInterval: ReturnType<typeof setInterval> | null = null
let turnstileWidgetId: string | null = null

const state = reactive({
  name: undefined as string | undefined,
  email: undefined as string | undefined,
  subject: undefined as string | undefined,
  message: undefined as string | undefined,
  _gotcha: ''
})

type Schema = typeof state

function renderTurnstile() {
  if (!turnstileContainer.value || !window.turnstile || turnstileWidgetId) return

  turnstileWidgetId = window.turnstile.render(turnstileContainer.value, {
    'sitekey': config.public.turnstileSiteKey,
    'action': 'contact',
    'theme': 'auto',
    'callback': (token: string) => {
      turnstileToken.value = token
    },
    'expired-callback': () => {
      turnstileToken.value = ''
    },
    'error-callback': () => {
      turnstileToken.value = ''
    }
  })
}

function loadTurnstileScript() {
  if (window.turnstile) {
    renderTurnstile()
    return
  }

  const existing = document.querySelector<HTMLScriptElement>('script[data-turnstile-script]')
  if (existing) {
    existing.addEventListener('load', renderTurnstile, { once: true })
    return
  }

  const script = document.createElement('script')
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async = true
  script.defer = true
  script.dataset.turnstileScript = 'true'
  script.addEventListener('load', renderTurnstile, { once: true })
  document.head.appendChild(script)
}

onMounted(() => {
  loadTurnstileScript()
})

watch(turnstileContainer, (el) => {
  if (el && window.turnstile && !turnstileWidgetId) {
    renderTurnstile()
  }
})

onUnmounted(() => {
  if (cooldownInterval) {
    clearInterval(cooldownInterval)
  }
  if (turnstileWidgetId && window.turnstile) {
    window.turnstile.remove(turnstileWidgetId)
    turnstileWidgetId = null
  }
})

function validate(state: Partial<Schema>): FormError[] {
  const errors: FormError[] = []
  const name = state.name?.trim()
  const email = state.email?.trim()
  const message = state.message?.trim()

  if (!name) errors.push({ name: 'name', message: 'El nombre es obligatorio' })
  else if (name.length > 100) errors.push({ name: 'name', message: 'El nombre es demasiado largo' })

  if (!email) {
    errors.push({ name: 'email', message: 'El email es obligatorio' })
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.push({ name: 'email', message: 'Introduce un email válido' })
  }

  if (!message) errors.push({ name: 'message', message: 'Por favor escribe un mensaje' })
  else if (message.length < 10) errors.push({ name: 'message', message: 'El mensaje es muy corto' })
  else if (message.length > 2000) errors.push({ name: 'message', message: 'El mensaje supera el límite de 2000 caracteres' })

  return errors
}

function startCooldown() {
  cooldownTime.value = 30
  if (cooldownInterval) clearInterval(cooldownInterval)
  cooldownInterval = setInterval(() => {
    cooldownTime.value--
    if (cooldownTime.value <= 0 && cooldownInterval) {
      clearInterval(cooldownInterval)
      cooldownInterval = null
    }
  }, 1000)
}

async function onSubmit(_event: FormSubmitEvent<Schema>) {
  if (cooldownTime.value > 0) {
    toast.add({
      title: 'Espera un momento',
      description: `Por favor espera ${cooldownTime.value} segundos antes de enviar otro mensaje.`,
      color: 'warning',
      icon: 'i-lucide-clock'
    })
    return
  }

  if (state._gotcha) {
    return
  }

  if (!turnstileToken.value) {
    toast.add({
      title: 'Verificación requerida',
      description: 'Completa la verificación de seguridad antes de enviar el mensaje.',
      color: 'warning',
      icon: 'i-lucide-alert-circle'
    })
    return
  }

  loading.value = true

  try {
    await $fetch(config.public.contactApiUrl, {
      method: 'POST',
      body: {
        'name': state.name?.trim(),
        'email': state.email?.trim(),
        'subject': state.subject?.trim(),
        'message': state.message?.trim(),
        '_gotcha': state._gotcha,
        'cf-turnstile-response': turnstileToken.value
      },
      headers: {
        Accept: 'application/json'
      }
    })

    toast.add({
      title: '¡Mensaje enviado!',
      description: 'Me pondré en contacto contigo pronto.',
      color: 'primary',
      icon: 'i-lucide-check-circle'
    })

    state.name = undefined
    state.email = undefined
    state.subject = undefined
    state.message = undefined
    state._gotcha = ''

    startCooldown()
  } catch (err: unknown) {
    const rawError = (err as { data?: { error?: unknown } })?.data?.error
    const serverMessage = typeof rawError === 'string' ? rawError : undefined
    toast.add({
      title: 'Error',
      description: serverMessage || 'Hubo un problema al enviar el mensaje. Inténtalo más tarde.',
      color: 'error',
      icon: 'i-lucide-alert-circle'
    })
  } finally {
    loading.value = false
    turnstileToken.value = ''
    if (turnstileWidgetId && window.turnstile) {
      window.turnstile.reset(turnstileWidgetId)
    }
  }
}
</script>

<template>
  <div class="w-full max-w-6xl mx-auto py-10 px-4">
    <h2
      class="text-3xl md:text-5xl font-extrabold mb-8 text-center bg-clip-text text-transparent bg-linear-to-r from-green-500 to-teal-600"
    >
      Contáctame
    </h2>

    <UPageCard
      title=""
      description=""
      icon=""
      spotlight
      class="w-full rounded-2xl md:rounded-3xl"
    >
      <div class="flex items-center justify-center py-8 md:py-16 px-2">
        <UForm
          :validate="validate"
          :state="state"
          class="space-y-4 w-full max-w-lg mx-auto"
          @submit="onSubmit"
        >
          <input
            v-model="state._gotcha"
            type="text"
            name="_gotcha"
            class="opacity-0 absolute -z-10 w-0 h-0"
            tabindex="-1"
            autocomplete="off"
          >

          <UFormField
            label="Nombre"
            name="name"
            class="w-full"
          >
            <UInput
              v-model="state.name"
              placeholder="Tu nombre"
              icon="i-lucide-user"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Email"
            name="email"
            class="w-full"
          >
            <UInput
              v-model="state.email"
              placeholder="tucorreo@ejemplo.com"
              icon="i-lucide-mail"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Asunto"
            name="subject"
            class="w-full"
          >
            <UInput
              v-model="state.subject"
              placeholder="Interés en colaborar..."
              icon="i-lucide-tag"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Mensaje"
            name="message"
            class="w-full"
          >
            <UTextarea
              v-model="state.message"
              placeholder="Hola, me gustaría hablar sobre..."
              :rows="4"
              class="w-full"
            />
          </UFormField>

          <div class="flex justify-center pt-1 min-h-[65px]">
            <div ref="turnstileContainer" />
          </div>

          <div class="pt-2">
            <UButton
              type="submit"
              block
              :loading="loading"
              :disabled="cooldownTime > 0"
              :icon="cooldownTime > 0 ? 'i-lucide-timer' : 'i-lucide-send'"
              :color="cooldownTime > 0 ? 'neutral' : 'primary'"
              variant="solid"
            >
              {{ cooldownTime > 0 ? `Espera ${cooldownTime}s para enviar otro` : 'Enviar Mensaje' }}
            </UButton>
          </div>
        </UForm>
      </div>
    </UPageCard>
  </div>
</template>
