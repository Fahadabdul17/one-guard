import type { User, LoginCredentials, AuthResponse } from '@/types/auth';

// Mock users for different roles
const MOCK_USERS: Record<string, User> = {
  'admin@plantation.com': {
    id: '1',
    name: 'Admin User',
    email: 'admin@plantation.com',
    role: 'ADMIN',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff',
  },
  'legal@plantation.com': {
    id: '2',
    name: 'Legal Officer',
    email: 'legal@plantation.com',
    role: 'LEGAL_OFFICER',
    avatar: 'https://ui-avatars.com/api/?name=Legal+Officer&background=2f5849&color=fff',
  },
  'viewer@plantation.com': {
    id: '3',
    name: 'Viewer User',
    email: 'viewer@plantation.com',
    role: 'VIEWER',
    avatar: 'https://ui-avatars.com/api/?name=Viewer+User&background=6c757d&color=fff',
  },
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(1000); // Simulate network delay

    const user = MOCK_USERS[credentials.email];

    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Return mock JWT and user
    return {
      user,
      token: `mock-jwt-token-${user.id}-${Date.now()}`,
    };
  },

  logout: async (): Promise<void> => {
    await delay(500);
    // In a real app, invalidate token server-side
  },

  getUserProfile: async (token: string): Promise<User | null> => {
    await delay(500);
    // Simple mock validation logic
    if (!token.startsWith('mock-jwt-token-')) return null;
    
    // Extract ID from mock token
    const parts = token.split('-');
    const userId = parts[3];
    
    return Object.values(MOCK_USERS).find(u => u.id === userId) || null;
  }
};
