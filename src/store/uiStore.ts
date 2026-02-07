import { create } from 'zustand';

interface UIState {
    isMobileMenuOpen: boolean;
    isHeaderSolid: boolean;
    isSidebarCollapsed: boolean;
    toggleMobileMenu: () => void;
    closeMobileMenu: () => void;
    setHeaderSolid: (solid: boolean) => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
    isMobileMenuOpen: false,
    isHeaderSolid: false,
    isSidebarCollapsed: false,
    toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
    closeMobileMenu: () => set({ isMobileMenuOpen: false }),
    setHeaderSolid: (solid) => set({ isHeaderSolid: solid }),
    setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
}));
