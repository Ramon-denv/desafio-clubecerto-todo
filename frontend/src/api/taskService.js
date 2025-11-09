import axios from 'axios';
import { env } from '@/env';

const api = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: 10000,
});

export async function createTodo(payload) {
  const { data } = await api.post('/todos', payload);
  return data;
}

export async function listTodos({ page = 1, limit = 10, search = '' } = {}) {
  const params = { page, limit };
  if (search) params.search = search;
  const { data } = await api.get('/todos', { params });
  return data;
}

export async function getTodoById(id) {
  const { data } = await api.get(`/todos/${id}`);
  return data;
}

export async function updateTodo(id, payload) {
  const { data } = await api.patch(`/todos/${id}`, payload);
  return data;
}

export async function deleteTodo(id) {
  const { data } = await api.delete(`/todos/${id}`);
  return data;
}

export async function getAuditLogs(id) {
  const { data } = await api.get(`/todos/${id}/audit`);
  return data;
}
