<template>
  <div class="max-w-3xl mx-auto mt-10">
    <h1 class="text-3xl font-bold mb-4">Todo List</h1>

    <div class="mb-4 flex gap-2 items-center">
      <input v-model="query" @keyup.enter="onSearch" placeholder="Buscar tarefas" class="flex-1 p-2 border rounded" />
      <button @click="onSearch" class="px-4 py-2 bg-gray-800 text-white rounded">Buscar</button>
      <button
        @click="openAdd"
        class="ml-2 px-6 py-3 text-black font-extrabold uppercase rounded-full shadow-md hover:shadow-lg transition-all bg-[#1cff88] hover:bg-[#12e06f]"
        aria-label="Adicionar tarefa"
      >
        Adicionar tarefa
      </button>
    </div>

    <TaskList />

    <Modal v-if="showForm" @close="closeForm">
      <TaskForm :task="editingTask" @saved="onSaved" @close="closeForm" />
    </Modal>

    <TaskAuditModal :visible="showAudit" :taskId="auditTaskId" @close="closeAudit" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import TaskForm from '@/components/tasks/TaskForm.vue';
import TaskList from '@/components/tasks/TaskList.vue';
import TaskAuditModal from '@/components/tasks/TaskAuditModal.vue';
import Modal from '@/components/ui/Modal.vue';
import { useTasksStore } from '@/store/tasksStore';

const store = useTasksStore();
const query = ref('');
const showAudit = ref(false);
const auditTaskId = ref(null);

const showForm = ref(false);
const editingTask = ref(null);

const onSearch = async () => {
  await store.fetchTasks({ page: 1, limit: store.meta.limit, search: query.value });
}

const closeAudit = () => {
  showAudit.value = false;
  auditTaskId.value = null;
}

onMounted(async () => {
  await store.fetchTasks({ page: 1, limit: store.meta.limit });
  window.addEventListener('open-audit', (e) => {
    auditTaskId.value = e.detail;
    showAudit.value = true;
  });
});

window.addEventListener('edit-task', async (e) => {
  const id = e.detail;
  const t = await store.fetchTask(id);
  editingTask.value = t;
  showForm.value = true;
});

const openAdd = () => {
  editingTask.value = null;
  showForm.value = true;
}

const closeForm = () => {
  editingTask.value = null;
  showForm.value = false;
}

const onSaved = (task) => {
  closeForm();
}
</script>