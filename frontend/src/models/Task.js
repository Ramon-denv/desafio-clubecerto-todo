export function createTask(data = {}) {
  return {
    id: data.id ?? null,
    title: (data.title ?? '').toString(),
    description: (data.description ?? '').toString(),
    completed: !!data.completed,
    createdAt: data.createdAt ?? new Date().toISOString(),
    updatedAt: data.updatedAt ?? null,
  };
}

export function isValidTask(obj) {
  return obj && typeof obj.title === 'string' && obj.title.trim().length > 0;
}

export default { createTask, isValidTask };