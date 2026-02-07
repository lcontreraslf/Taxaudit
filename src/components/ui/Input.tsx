import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    variant?: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea';
    options?: { value: string; label: string }[];
}

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, InputProps>(
    ({ label, error, helperText, variant = 'text', className = '', options, ...props }, ref) => {
        const baseInputStyles = 'w-full px-4 py-2 bg-corporate-darker border rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 text-text-primary placeholder-text-muted';
        const errorStyles = error
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
            : 'border-border-subtle focus:ring-corporate-emerald focus:border-corporate-emerald hover:border-border-light';

        const inputClasses = `${baseInputStyles} ${errorStyles} ${className}`;

        const renderInput = () => {
            if (variant === 'textarea') {
                return (
                    <textarea
                        ref={ref as React.Ref<HTMLTextAreaElement>}
                        className={`${inputClasses} min-h-[100px] resize-y`}
                        {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                    />
                );
            }

            if (variant === 'select' && options) {
                return (
                    <select
                        ref={ref as React.Ref<HTMLSelectElement>}
                        className={inputClasses}
                        {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
                    >
                        <option value="">Seleccionar...</option>
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                );
            }

            return (
                <input
                    ref={ref as React.Ref<HTMLInputElement>}
                    type={variant}
                    className={inputClasses}
                    {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                />
            );
        };

        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-text-secondary mb-1.5">
                        {label}
                        {props.required && <span className="text-corporate-emerald ml-1">*</span>}
                    </label>
                )}
                {renderInput()}
                {error && (
                    <p className="mt-1.5 text-sm text-red-500">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1.5 text-sm text-text-muted">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
