<template>
  <form @submit.prevent="onSubmit" class="mb-4 bg-white p-4 rounded shadow">
    <div class="flex gap-2 items-center">
      <input v-model="title" placeholder="Título da tarefa" class="flex-1 p-2 border rounded" />
      <button :disabled="submitting" class="px-4 py-2 bg-[#1cff88] hover:bg-[#12e06f] text-white rounded">
        {{ submitting ? 'Salvando...' : (isEdit ? 'Salvar' : 'Adicionar') }}
      </button>
    </div>
    <textarea v-model="description" placeholder="Descrição (opcional)" class="mt-2 p-2 w-full border rounded"></textarea>
  </form>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { useTasksStore } from '@/store/tasksStore';

const props = defineProps({ task: Object });
const emit = defineEmits(['saved', 'close']);

const store = useTasksStore();
const title = ref('');
const description = ref('');
const submitting = ref(false);

const isEdit = computed(() => !!props.task && !!props.task.id);

watch(() => props.task, (t) => {
  if (t) {
    title.value = t.title || '';
    description.value = t.description || '';
  } else {
    title.value = '';
    description.value = '';
  }
}, { immediate: true });

const onSubmit = async () => {
  if (!title.value.trim()) return;
  submitting.value = true;
  try {
    if (isEdit.value) {
      const updated = await store.editTask(props.task.id, { title: title.value, description: description.value });
      emit('saved', updated);
    } else {
      const created = await store.addTask({ title: title.value, description: description.value, completed: false });
      emit('saved', created);
      title.value = '';
      description.value = '';
    }
  } catch (err) {
    console.error(err);
  } finally {
    submitting.value = false;
  }
}
</script>