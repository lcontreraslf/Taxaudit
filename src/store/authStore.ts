import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, User } from '../types';

// Mock users for authentication
const MOCK_USERS = [
    {
        id: '1',
        name: 'Admin Usuario',
        email: 'admin@taxaudit.cl',
        password: 'admin123',
        role: 'admin' as const,
        projectIds: [],
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Usuario Regular',
        email: 'usuario@taxaudit.cl',
        password: 'usuario123',
        role: 'usuario' as const,
        projectIds: [],
        createdAt: new Date().toISOString(),
    },
];

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: async (email: string, password: string): Promise<boolean> => {
                // Simulate API delay
                await new Promise((resolve) => setTimeout(resolve, 500));

                const user = MOCK_USERS.find(
                    (u) => u.email === email && u.password === password
                );

                if (user) {
                    const { password: _, ...userWithoutPassword } = user;
                    set({ user: userWithoutPassword, isAuthenticated: true });
                    return true;
                }

                return false;
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            setUser: (user: User | null) => {
                set({ user, isAuthenticated: !!user });
            },
        }),
        {
            name: 'auth-storage',
        }
    )
);
