import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    hover = true
}) => {
    const baseStyles = 'bg-light-bg-secondary dark:bg-[#111827] border border-light-border dark:border-[#1F2937] rounded-xl p-6 transition-all duration-300';
    const hoverStyles = hover ? 'hover:border-[#10B981]/50 hover:shadow-lg hover:shadow-[#10B981]/10 hover:-translate-y-1' : '';

    return (
        <div className={`${baseStyles} ${hoverStyles} ${className}`}>
            {children}
        </div>
    );
};
