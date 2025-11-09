<template>
  <div>
    <div v-if="store.loading" class="p-4 text-center">Carregando...</div>
    <div v-else>
      <div class="flex flex-col md:flex-row gap-6">
        <section class="flex-1">
          <h2 class="text-lg font-semibold mb-2">A Fazer ({{ pending.length }})</h2>
          <div v-if="pending.length === 0" class="text-sm text-gray-500 mb-2">Nenhuma tarefa pendente.</div>
          <div class="space-y-2">
            <TaskItem v-for="t in pending" :key="t.id" :task="t"
              @toggle="toggle" @delete="del" @open-audit="openAudit" @edit="onEdit" />
          </div>
        </section>

        <section class="flex-1">
          <h2 class="text-lg font-semibold mb-2">Finalizadas ({{ completed.length }})</h2>
          <div v-if="completed.length === 0" class="text-sm text-gray-500 mb-2">Nenhuma tarefa finalizada.</div>
          <div class="space-y-2">
            <TaskItem v-for="t in completed" :key="t.id" :task="t"
              @toggle="toggle" @delete="del" @open-audit="openAudit" @edit="onEdit" />
          </div>
        </section>
      </div>
      <div class="flex justify-between items-center mt-4">
        <div class="text-sm text-gray-500">Total: {{ store.meta.total }}</div>
        <div class="flex gap-2">
          <button :disabled="store.meta.page <= 1" @click="anterior" class="px-3 py-1 bg-gray-200 rounded">Anterior</button>
          <button :disabled="store.meta.page >= store.meta.totalPages" @click="proximo" class="px-3 py-1 bg-gray-200 rounded">Próximo</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import TaskItem from './TaskItem.vue'
import { computed } from 'vue'
import { useTasksStore } from '@/store/tasksStore'

const props = defineProps({})
const store = useTasksStore()

const pending = computed(() => store.tasks.filter(t => !t.completed))
const completed = computed(() => store.tasks.filter(t => t.completed))

const toggle = (id) => store.toggleTask(id)
const del = (id) => store.removeTask(id)
const openAudit = (id) => {
  const ev = new CustomEvent('open-audit', { detail: id })
  window.dispatchEvent(ev)
}

const anterior = () => {
  if (store.meta.page > 1) store.fetchTasks({ page: store.meta.page - 1, limit: store.meta.limit })
}
const onEdit = (id) => {
  const ev = new CustomEvent('edit-task', { detail: id })
  window.dispatchEvent(ev)
}
const proximo = () => {
  if (store.meta.page < store.meta.totalPages) store.fetchTasks({ page: store.meta.page + 1, limit: store.meta.limit })
}
</script>