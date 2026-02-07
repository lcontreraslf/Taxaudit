import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Clock,
    FolderKanban,
    Users,
    UserCog,
    LogOut,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';

interface SidebarProps {
    isMobileOpen: boolean;
    onMobileClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onMobileClose }) => {
    const { user, logout } = useAuthStore();
    const { isSidebarCollapsed, setSidebarCollapsed } = useUIStore();

    const toggleCollapse = () => {
        setSidebarCollapsed(!isSidebarCollapsed);
    };

    const navItems = [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/time', icon: Clock, label: 'Registro de Tiempo' },
        { to: '/projects', icon: FolderKanban, label: 'Proyectos' },
        { to: '/clients', icon: Users, label: 'Clientes' },
        { to: '/users', icon: UserCog, label: 'Usuarios', adminOnly: true },
    ];

    const filteredNavItems = navItems.filter(
        (item) => !item.adminOnly || user?.role === 'admin'
    );

    return (
        <>
            {/* Mobile Backdrop */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onMobileClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-0 left-0 h-full bg-light-bg-secondary dark:bg-corporate-dark border-r border-light-border dark:border-border-subtle z-50
          transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                <div className="flex flex-col h-full">
                    {/* Logo/Brand */}
                    <div className="h-16 flex items-center justify-between px-4 border-b border-light-border dark:border-border-subtle">
                        {!isSidebarCollapsed && (
                            <h1 className="text-xl font-bold text-corporate-emerald">TaxAudit</h1>
                        )}
                        <button
                            onClick={toggleCollapse}
                            className="hidden lg:flex p-2 hover:bg-light-border-subtle dark:hover:bg-border-subtle rounded-lg text-light-text-secondary dark:text-text-muted hover:text-light-text-primary dark:hover:text-text-primary transition-colors"
                        >
                            {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                        {filteredNavItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    onClick={onMobileClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive
                                            ? 'bg-corporate-emerald text-corporate-dark font-semibold'
                                            : 'text-light-text-secondary dark:text-text-secondary hover:bg-light-border-subtle dark:hover:bg-border-subtle hover:text-light-text-primary dark:hover:text-text-primary'
                                        } ${isSidebarCollapsed ? 'justify-center' : ''}`
                                    }
                                    title={isSidebarCollapsed ? item.label : undefined}
                                >
                                    <Icon size={18} className="flex-shrink-0" />
                                    {!isSidebarCollapsed && <span>{item.label}</span>}
                                </NavLink>
                            );
                        })}
                    </nav>

                    {/* User Info & Logout */}
                    <div className="p-4 border-t border-light-border dark:border-border-subtle">
                        {!isSidebarCollapsed && user && (
                            <div className="mb-3 px-3 py-2 bg-light-border-subtle dark:bg-border-subtle rounded-lg">
                                <p className="text-sm font-medium text-light-text-primary dark:text-text-primary truncate">{user.name}</p>
                                <p className="text-xs text-light-text-muted dark:text-text-muted truncate">{user.email}</p>
                            </div>
                        )}
                        <button
                            onClick={logout}
                            className={`
                flex items-center gap-3 w-full px-3 py-2.5 rounded-lg
                text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors
                ${isSidebarCollapsed ? 'justify-center' : ''}
              `}
                            title={isSidebarCollapsed ? 'Cerrar sesión' : undefined}
                        >
                            <LogOut size={18} className="flex-shrink-0" />
                            {!isSidebarCollapsed && <span>Cerrar sesión</span>}
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};
