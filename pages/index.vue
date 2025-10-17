<template>
  <UCard>
    <template #header>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <UFormGroup label="Dodaj zadatak" help="Unesite zadatak i kliknite na dugme Dodaj.">
          <div class="flex flex-col gap-2 sm:flex-row">
            <UInput
              v-model="newTodo"
              placeholder="Npr. Kupiti namirnice"
              size="lg"
              class="flex-1"
            />
            <UButton type="submit" size="lg" icon="i-heroicons-plus-circle-20-solid">
              Dodaj
            </UButton>
          </div>
        </UFormGroup>
      </form>
    </template>

    <div class="space-y-6">
      <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div class="flex flex-wrap items-center gap-2">
          <UBadge color="primary" variant="soft" size="lg">
            Aktivni: {{ remainingCount }}
          </UBadge>
          <UBadge color="emerald" variant="soft" size="lg">
            Završeni: {{ completedCount }}
          </UBadge>
        </div>

        <UButtonGroup size="sm" orientation="horizontal">
          <UButton
            v-for="option in filters"
            :key="option.value"
            :variant="filter === option.value ? 'solid' : 'soft'"
            color="gray"
            @click="filter = option.value"
          >
            <UIcon :name="option.icon" class="mr-1" />
            {{ option.label }}
          </UButton>
        </UButtonGroup>
      </div>

      <UDivider />

      <div v-if="filteredTodos.length === 0" class="flex flex-col items-center justify-center gap-2 py-12 text-center">
        <UIcon name="i-heroicons-clipboard-document-check" class="text-4xl text-gray-400" />
        <p class="text-lg font-medium">Sve je sređeno!</p>
        <p class="text-sm text-gray-500">Dodajte novi zadatak da biste nastavili sa planiranjem.</p>
      </div>

      <ul v-else class="space-y-3">
        <li v-for="todo in filteredTodos" :key="todo.id">
          <UCard :ui="{ body: { padding: 'p-4' } }" class="transition-all">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div class="flex items-start gap-3">
                <UCheckbox
                  :model-value="todo.done"
                  @update:model-value="() => toggleTodo(todo.id)"
                  aria-label="Označi zadatak kao završen"
                />
                <div>
                  <p :class="['text-base font-medium', todo.done ? 'line-through text-gray-400' : '']">
                    {{ todo.title }}
                  </p>
                  <p class="text-xs text-gray-500">Kreirano: {{ formatDate(todo.createdAt) }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2 self-end sm:self-auto">
                <UBadge v-if="todo.done" color="emerald" variant="soft">
                  Završeno
                </UBadge>
                <UButton
                  color="red"
                  variant="soft"
                  icon="i-heroicons-trash"
                  aria-label="Obriši zadatak"
                  @click="removeTodo(todo.id)"
                />
              </div>
            </div>
          </UCard>
        </li>
      </ul>

      <div v-if="completedCount > 0" class="flex justify-end">
        <UButton color="red" variant="outline" @click="handleClearCompleted">
          Obriši završene ({{ completedCount }})
        </UButton>
      </div>
    </div>
  </UCard>
</template>

<script setup lang="ts">
const newTodo = ref('')
const filter = ref<'all' | 'active' | 'completed'>('all')
const filters = [
  { label: 'Sve', value: 'all', icon: 'i-heroicons-queue-list' },
  { label: 'Aktivni', value: 'active', icon: 'i-heroicons-clock' },
  { label: 'Završeni', value: 'completed', icon: 'i-heroicons-check-circle' }
]

const { todos, addTodo, toggleTodo, removeTodo, clearCompleted, remainingCount, completedCount } = useTodos()

const filteredTodos = computed(() => {
  if (filter.value === 'active') {
    return todos.value.filter((todo) => !todo.done)
  }
  if (filter.value === 'completed') {
    return todos.value.filter((todo) => todo.done)
  }
  return todos.value
})

const handleSubmit = () => {
  addTodo(newTodo.value)
  newTodo.value = ''
}

const handleClearCompleted = () => {
  clearCompleted()
}

const formatDate = (value: string) => {
  return new Date(value).toLocaleString('sr-RS', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })
}
</script>
