import { defineStore } from 'pinia';
import {
  createTodo,
  listTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  getAuditLogs,
} from '@/api/taskService';
import { createTask } from '@/models/Task';

export const useTasksStore = defineStore('tasks', {
  state: () => ({
    tasks: [],
    meta: { total: 0, page: 1, limit: 10, totalPages: 1 },
    loading: false,
    error: null,
    currentTask: null,
    auditLogs: [],
  }),
  actions: {
    async fetchTasks(opts = {}) {
      this.loading = true;
      this.error = null;
      try {
  const resp = await listTodos(opts);
  const items = resp.data || resp || [];
  this.tasks = Array.isArray(items) ? items.map(createTask) : items;
  this.meta = resp.meta || { total: this.tasks.length, page: opts.page || 1, limit: opts.limit || 10, totalPages: 1 };
      } catch (err) {
        this.error = err;
        console.error('fetchTasks error', err);
      } finally {
        this.loading = false;
      }
    },
    async addTask(payload) {
      this.loading = true;
      this.error = null;
      try {
  const created = await createTodo(payload);
  const normalized = createTask(created);
  this.tasks.unshift(normalized);
        const total = (this.meta && this.meta.total) ? this.meta.total + 1 : this.tasks.length;
        this.meta.total = total;
        this.meta.totalPages = Math.max(1, Math.ceil(total / (this.meta.limit || 10)));
      } catch (err) {
        this.error = err;
        console.error('addTask error', err);
      } finally {
        this.loading = false;
      }
    },
    async toggleTask(id) {
      this.loading = true;
      this.error = null;
      try {
        const task = this.tasks.find(t => t.id === id);
        if (!task) throw new Error('Task not found');
  const updated = await updateTodo(id, { completed: !task.completed });
  const normalized = createTask(updated);
  Object.assign(task, normalized);
      } catch (err) {
        this.error = err;
        console.error('toggleTask error', err);
      } finally {
        this.loading = false;
      }
    },
    async removeTask(id) {
      this.loading = true;
      this.error = null;
      try {
        await deleteTodo(id);
        this.tasks = this.tasks.filter(t => t.id !== id);
        if (this.meta && typeof this.meta.total === 'number' && this.meta.total > 0) {
          this.meta.total = Math.max(0, this.meta.total - 1);
          this.meta.totalPages = Math.max(1, Math.ceil(this.meta.total / (this.meta.limit || 10)));
        } else {
          this.meta.total = this.tasks.length;
          this.meta.totalPages = Math.max(1, Math.ceil(this.meta.total / (this.meta.limit || 10)));
        }
      } catch (err) {
        this.error = err;
        console.error('removeTask error', err);
      } finally {
        this.loading = false;
      }
    },
    async fetchTask(id) {
      this.loading = true;
      this.error = null;
      try {
  const t = await getTodoById(id);
  const normalized = createTask(t);
  this.currentTask = normalized;
  return normalized;
      } catch (err) {
        this.error = err;
        console.error('fetchTask error', err);
      } finally {
        this.loading = false;
      }
    },
    async editTask(id, payload) {
      this.loading = true;
      this.error = null;
      try {
  const updated = await updateTodo(id, payload);
  const normalized = createTask(updated);
  const idx = this.tasks.findIndex(t => t.id === id);
  if (idx !== -1) this.tasks.splice(idx, 1, normalized);
  if (this.currentTask && this.currentTask.id === id) this.currentTask = normalized;
  return normalized;
      } catch (err) {
        this.error = err;
        console.error('editTask error', err);
        throw err;
      } finally {
        this.loading = false;
      }
    },
    async fetchAudit(id) {
      this.loading = true;
      this.error = null;
      try {
        const logs = await getAuditLogs(id);
        this.auditLogs = logs;
        return logs;
      } catch (err) {
        this.error = err;
        console.error('fetchAudit error', err);
      } finally {
        this.loading = false;
      }
    },
  },
});