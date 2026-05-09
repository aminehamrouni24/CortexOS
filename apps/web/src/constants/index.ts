export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  WORKSPACE: '/workspace',
  KNOWLEDGE: '/knowledge',
  WORKFLOWS: '/workflows',
  SETTINGS: '/settings',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  AI: {
    AGENTS: '/ai/agents',
    CHAT: '/ai/chat',
    STREAM: '/ai/chat/stream',
  },
  DOCUMENTS: {
    UPLOAD: '/documents/upload',
    LIST: '/documents',
    SEARCH: '/vectors/search',
  },
  WORKFLOWS: {
    LIST: '/workflows',
    CREATE: '/workflows',
    UPDATE: '/workflows/:id',
    DELETE: '/workflows/:id',
  },
};
