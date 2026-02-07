import React from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

interface DashboardHeaderProps {
    onMenuClick: () => void;
    title: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onMenuClick, title }) => {
    const { isDarkMode, toggleTheme } = useThemeStore();

    return (
        <header className="h-16 bg-light-bg-secondary dark:bg-corporate-darker border-b border-light-border dark:border-border-subtle flex items-center justify-between px-4 lg:px-6 transition-colors duration-200">
            {/* Mobile Menu Button + Title */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 hover:bg-light-border-subtle dark:hover:bg-border-subtle rounded-lg text-light-text-secondary dark:text-text-muted hover:text-light-text-primary dark:hover:text-text-primary transition-colors"
                    aria-label="Abrir menú"
                >
                    <Menu size={20} />
                </button>
                <h1 className="text-lg lg:text-xl font-bold text-light-text-primary dark:text-text-primary">{title}</h1>
            </div>

            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className="p-2 hover:bg-light-border-subtle dark:hover:bg-border-subtle rounded-lg text-light-text-secondary dark:text-text-muted hover:text-corporate-emerald transition-all duration-200"
                aria-label={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                title={isDarkMode ? 'Modo claro' : 'Modo oscuro'}
            >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
        </header>
    );
};
