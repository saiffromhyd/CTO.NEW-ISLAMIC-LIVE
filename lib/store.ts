import { create } from 'zustand';

export type UserRole = 'reader' | 'scholar' | 'admin';

interface User {
  name: string;
  email: string;
  role: UserRole;
}

interface AuthStore {
  user: User | null;
  userRole: UserRole;
  selectedRole: UserRole;
  setRole: (role: UserRole) => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: {
    name: 'Test User',
    email: 'test@example.com',
    role: 'reader',
  },
  userRole: 'reader',
  selectedRole: 'reader',
  setRole: (role) => set({ userRole: role, selectedRole: role }),
  setUser: (user) => set({ user, userRole: user.role }),
}));

// Role-based utility functions
export const canEditArticles = (role: UserRole): boolean => {
  return role === 'scholar' || role === 'admin';
};

export const canPublish = (role: UserRole): boolean => {
  return role === 'admin';
};

export const canBookmark = (): boolean => {
  return true; // All roles can bookmark
};

export const canDeleteArticles = (role: UserRole): boolean => {
  return role === 'admin';
};

export const canCreateArticles = (role: UserRole): boolean => {
  return role === 'scholar' || role === 'admin';
};
