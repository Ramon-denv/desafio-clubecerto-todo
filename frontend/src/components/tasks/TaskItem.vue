<template>
  <div class="flex items-center justify-between p-3 bg-white rounded shadow mb-2">
    <label class="flex items-center gap-3">
      <input type="checkbox" :checked="task.completed" @change="onToggle" class="w-4 h-4" />
      <div>
        <div :class="{ 'line-through text-gray-500': task.completed }" class="font-medium">{{ task.title }}</div>
        <div class="text-sm text-gray-500">{{ task.description }}</div>
      </div>
    </label>
    <div class="flex items-center gap-2">
      <button @click="$emit('open-audit', task.id)" title="Auditoria" class="px-2 py-1 text-sm bg-gray-100 rounded">Logs</button>
      <button @click="$emit('edit', task.id)" title="Editar" class="p-2 bg-gray-100 rounded hover:bg-gray-200">
        <PencilSquareIcon class="w-5 h-5 text-gray-700" />
      </button>
      <button @click="$emit('delete', task.id)" title="Excluir" class="p-2 text-red-500 hover:text-red-700">
        <TrashIcon class="w-5 h-5" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { PencilSquareIcon, TrashIcon } from '@heroicons/vue/24/outline'

const props = defineProps({ task: Object })
const emit = defineEmits(['delete', 'toggle', 'open-audit', 'edit'])

const onToggle = () => emit('toggle', props.task.id)
</script>