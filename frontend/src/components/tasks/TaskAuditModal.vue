<template>
  <div v-if="visible" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div class="bg-white rounded p-4 w-11/12 max-w-2xl shadow">
      <div class="flex justify-between items-center mb-3">
        <h3 class="font-bold">Auditoria - Tarefa</h3>
        <button @click="$emit('close')" class="text-gray-600">✕</button>
      </div>

      <div v-if="loading" class="p-4 text-center">Carregando logs...</div>
      <div v-else>
        <div v-if="logs.length === 0" class="text-sm text-gray-500">Sem registros.</div>
        <ul>
          <li v-for="l in logs" :key="l.id" class="p-2 border-b">
            <div class="text-sm text-gray-600">{{ new Date(l.timestamp).toLocaleString() }} • {{ l.action }}</div>
            <pre class="text-xs mt-1 bg-gray-100 p-2 rounded overflow-x-auto">{{ JSON.stringify(l.changes, null, 2) }}</pre>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useTasksStore } from '@/store/tasksStore';

const props = defineProps({ visible: Boolean, taskId: [String, Number] })
const emit = defineEmits(['close'])

const store = useTasksStore();
const logs = ref([]);
const loading = ref(false);

const load = async (id) => {
  if (!id) return;
  loading.value = true;
  await store.fetchAudit(id);
  logs.value = store.auditLogs || [];
  loading.value = false;
}

watch(() => props.taskId, (id) => {
  if (id) load(id);
})

onMounted(() => {
  if (props.taskId) load(props.taskId);
})
</script>