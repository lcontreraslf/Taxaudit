import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    fullWidth = false,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-corporate-dark disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-corporate-emerald text-corporate-dark hover:bg-corporate-emerald-dark focus:ring-corporate-emerald shadow-md hover:shadow-lg active:bg-corporate-emerald-dark',
        secondary: 'bg-transparent text-modal-text-primary border border-border-light hover:bg-border-subtle focus:ring-border-light',
        ghost: 'bg-transparent text-modal-text-secondary hover:text-modal-text-primary hover:bg-border-subtle focus:ring-border-subtle',
        danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-md hover:shadow-lg'
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg'
    };

    const widthClass = fullWidth ? 'w-full' : '';

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
