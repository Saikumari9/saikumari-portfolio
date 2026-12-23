import {
  AdminUser,
  ContactMessageItem,
  DashboardOverview,
  ExperienceItem,
  PaginationInfo,
  PortfolioData,
  PortfolioProfile,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const TOKEN_KEY = 'sp_portfolio_admin_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export class ApiError extends Error {
  status: number;
  details?: Record<string, string[]>;

  constructor(message: string, status: number, details?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  requiresAuth = false
): Promise<T> {
  const headers = new Headers(options.headers);
  const isFormData = options.body instanceof FormData;
  if (!isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (requiresAuth) {
    const token = getStoredToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    if (requiresAuth && response.status === 401 && typeof window !== 'undefined') {
      setStoredToken(null);
      window.dispatchEvent(new Event('sp-auth-expired'));
    }
    const message = data?.error || `Request failed (${response.status})`;
    throw new ApiError(message, response.status, data?.details);
  }

  return data as T;
}

export const api = {
  // Public
  getPortfolio: () => request<PortfolioData>('/portfolio'),
  getProjects: (category?: string) =>
    request<{ projects: ProjectItem[]; pagination: PaginationInfo }>(
      `/projects${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`
    ),
  submitContact: (payload: {
    full_name: string;
    email: string;
    subject: string;
    message: string;
    website?: string;
  }) =>
    request<{ message: string; data?: ContactMessageItem }>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth
  login: (username: string, password: string) =>
    request<{ access_token: string; user: AdminUser }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  getMe: () => request<{ user: AdminUser }>('/auth/me', {}, true),

  // Admin
  getOverview: () => request<DashboardOverview>('/admin/overview', {}, true),
  updateProfile: (payload: Partial<PortfolioProfile>) =>
    request<{ message: string; profile: PortfolioProfile }>(
      '/admin/profile',
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),
  uploadMedia: (file: File, type: 'photo' | 'resume') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return request<{ message: string; url: string; profile: PortfolioProfile }>(
      '/admin/upload-media',
      { method: 'POST', body: formData },
      true
    );
  },

  // Admin Messages
  getMessages: (page = 1, status = 'all') =>
    request<{
      messages: ContactMessageItem[];
      pagination: PaginationInfo;
      unread_count: number;
    }>(`/admin/messages?page=${page}&per_page=10&status=${status}`, {}, true),
  markMessageRead: (id: number, is_read: boolean) =>
    request<{ data: ContactMessageItem }>(
      `/admin/messages/${id}/read`,
      { method: 'PATCH', body: JSON.stringify({ is_read }) },
      true
    ),
  deleteMessage: (id: number) =>
    request<{ message: string }>(`/admin/messages/${id}`, { method: 'DELETE' }, true),

  // Admin Projects
  createProject: (payload: Partial<ProjectItem>) =>
    request<{ project: ProjectItem }>(
      '/admin/projects',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),
  updateProject: (id: number, payload: Partial<ProjectItem>) =>
    request<{ project: ProjectItem }>(
      `/admin/projects/${id}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),
  deleteProject: (id: number) =>
    request<{ message: string }>(`/admin/projects/${id}`, { method: 'DELETE' }, true),

  // Admin Skills
  createSkill: (payload: Partial<SkillItem>) =>
    request<{ skill: SkillItem }>(
      '/admin/skills',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),
  updateSkill: (id: number, payload: Partial<SkillItem>) =>
    request<{ skill: SkillItem }>(
      `/admin/skills/${id}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),
  deleteSkill: (id: number) =>
    request<{ message: string }>(`/admin/skills/${id}`, { method: 'DELETE' }, true),

  // Admin Experience
  createExperience: (payload: Partial<ExperienceItem>) =>
    request<{ experience: ExperienceItem }>(
      '/admin/experience',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),
  updateExperience: (id: number, payload: Partial<ExperienceItem>) =>
    request<{ experience: ExperienceItem }>(
      `/admin/experience/${id}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),
  deleteExperience: (id: number) =>
    request<{ message: string }>(`/admin/experience/${id}`, { method: 'DELETE' }, true),
};
