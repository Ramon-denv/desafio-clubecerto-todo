import { ref } from 'vue';
import { useTasksStore } from '@/store/tasksStore';

export function useTasks() {
  const store = useTasksStore();
  const query = ref('');

  const load = async (page = 1) => {
    await store.fetchTasks({ page, limit: store.meta.limit, search: query.value });
  };

  const search = async () => {
    await load(1);
  };

  return {
    store,
    query,
    load,
    search,
  };
}