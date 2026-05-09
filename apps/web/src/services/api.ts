import axios, { AxiosInstance, AxiosError } from 'axios';
import { useAuthStore } from '@stores/authStore';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

class APIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.client.interceptors.request.use((config) => {
      const token = useAuthStore.getState().token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          useAuthStore.getState().logout();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  async register(email: string, password: string, name: string) {
    return this.client.post('/auth/register', { email, password, name });
  }

  async logout() {
    return this.client.post('/auth/logout');
  }

  async refreshToken() {
    return this.client.post('/auth/refresh');
  }

  // AI endpoints
  async chat(message: string, conversationId?: string) {
    return this.client.post('/ai/chat', { message, conversationId });
  }

  async streamChat(message: string, conversationId?: string) {
    return this.client.post(
      '/ai/chat/stream',
      { message, conversationId },
      { responseType: 'stream' }
    );
  }

  // Document endpoints
  async uploadDocument(file: File, organizationId: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('organizationId', organizationId);

    return this.client.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  async getDocuments(organizationId: string) {
    return this.client.get(`/documents?organizationId=${organizationId}`);
  }

  // Workflow endpoints
  async getWorkflows(organizationId: string) {
    return this.client.get(`/workflows?organizationId=${organizationId}`);
  }

  async createWorkflow(workflow: unknown) {
    return this.client.post('/workflows', workflow);
  }

  async updateWorkflow(id: string, workflow: unknown) {
    return this.client.put(`/workflows/${id}`, workflow);
  }

  async deleteWorkflow(id: string) {
    return this.client.delete(`/workflows/${id}`);
  }

  // Generic GET
  async get<T>(url: string) {
    return this.client.get<T>(url);
  }

  // Generic POST
  async post<T>(url: string, data: unknown) {
    return this.client.post<T>(url, data);
  }

  // Generic PUT
  async put<T>(url: string, data: unknown) {
    return this.client.put<T>(url, data);
  }

  // Generic DELETE
  async delete<T>(url: string) {
    return this.client.delete<T>(url);
  }
}

export const apiClient = new APIClient();
