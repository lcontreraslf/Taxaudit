import React from 'react';

type BadgeVariant = 'active' | 'inactive' | 'admin' | 'user' | 'default';

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'default',
    className = ''
}) => {
    const variants = {
        active: 'bg-corporate-emerald/20 text-corporate-emerald border-corporate-emerald/30',
        inactive: 'bg-border-subtle text-text-muted border-border-light',
        admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        user: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        default: 'bg-border-subtle text-text-secondary border-border-light'
    };

    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}
        >
            {children}
        </span>
    );
};
