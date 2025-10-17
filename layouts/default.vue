<template>
  <UApp>
    <UContainer class="py-8">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-semibold">Nuxt Todo</h1>
        <ColorScheme>
          <UButton
            icon="i-heroicons-sun-moon"
            variant="ghost"
            @click="toggleColorMode"
            :aria-label="colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          />
        </ColorScheme>
      </div>
      <slot />
    </UContainer>
  </UApp>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const toggleColorMode = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>
