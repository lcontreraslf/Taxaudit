import React, { forwardRef, useEffect, useRef } from 'react';
import { CustomDateInput } from './CustomDateInput';
import { CustomTimeInput } from './CustomTimeInput';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    variant?: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'date' | 'time';
    options?: { value: string; label: string }[];
}

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, InputProps>(
    ({ label, error, helperText, variant, className = '', options, ...props }, ref) => {
        // Priorizar type sobre variant para date y time
        // Si hay type="date" o type="time", usar esos tipos independientemente del variant
        const finalVariant = props.type === 'date' ? 'date' 
            : props.type === 'time' ? 'time'
            : variant || 'text';
        const baseInputStyles = 'w-full px-4 py-2 bg-border-subtle dark:bg-border-subtle bg-light-bg-secondary border border-border-light dark:border-border-light border-light-border rounded-lg transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-corporate-emerald focus:border-corporate-emerald text-modal-text-primary dark:text-modal-text-primary text-light-text-primary placeholder-modal-text-disabled dark:placeholder-modal-text-disabled placeholder-light-text-muted [&[type="date"]]:rounded-lg [&[type="time"]]:rounded-lg';
        const errorStyles = error
            ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
            : '';
        const disabledStyles = props.disabled ? 'text-modal-text-disabled cursor-not-allowed opacity-60' : '';

        const inputClasses = `${baseInputStyles} ${errorStyles} ${disabledStyles} ${className}`;
        const inputId = props.id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substr(2, 9)}` : undefined);
        const textareaRef = useRef<HTMLTextAreaElement>(null);

        // Auto-resize textarea cuando cambia el valor
        useEffect(() => {
            if (finalVariant === 'textarea' && textareaRef.current) {
                const textarea = textareaRef.current;
                textarea.style.height = 'auto';
                textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
            }
        }, [props.value, finalVariant]);

        const renderInput = () => {
            if (finalVariant === 'textarea') {
                const { onChange, ...textareaProps } = props as React.TextareaHTMLAttributes<HTMLTextAreaElement>;
                return (
                    <textarea
                        ref={(node) => {
                            textareaRef.current = node;
                            if (typeof ref === 'function') {
                                ref(node);
                            } else if (ref) {
                                (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current = node;
                            }
                        }}
                        id={inputId}
                        className={`${inputClasses} min-h-[44px] max-h-[200px] resize-none overflow-y-auto`}
                        rows={1}
                        onChange={(e) => {
                            const target = e.target;
                            target.style.height = 'auto';
                            target.style.height = `${Math.min(target.scrollHeight, 200)}px`;
                            if (onChange) {
                                onChange(e);
                            }
                        }}
                        {...textareaProps}
                    />
                );
            }

            if (finalVariant === 'select' && options) {
                return (
                    <select
                        ref={ref as React.Ref<HTMLSelectElement>}
                        id={inputId}
                        className={inputClasses}
                        {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
                    >
                        <option value="" className="text-modal-text-disabled bg-border-subtle">Seleccionar...</option>
                        {options.map((option) => (
                            <option key={option.value} value={option.value} className="text-modal-text-primary bg-border-subtle">
                                {option.label}
                            </option>
                        ))}
                    </select>
                );
            }

            // Usar componentes personalizados para date y time
            if (finalVariant === 'date') {
                const { onChange, onBlur, type, ...dateProps } = props as React.InputHTMLAttributes<HTMLInputElement>;
                return (
                    <CustomDateInput
                        value={props.value as string || ''}
                        onChange={(value) => {
                            if (onChange) {
                                const syntheticEvent = {
                                    target: { value, name: props.name },
                                } as React.ChangeEvent<HTMLInputElement>;
                                onChange(syntheticEvent);
                            }
                        }}
                        onBlur={onBlur}
                        id={inputId}
                        className={inputClasses}
                        placeholder={props.placeholder}
                        required={props.required}
                        disabled={props.disabled}
                        error={error}
                    />
                );
            }

            if (finalVariant === 'time') {
                const { onChange, onBlur, type, ...timeProps } = props as React.InputHTMLAttributes<HTMLInputElement>;
                return (
                    <CustomTimeInput
                        value={props.value as string || ''}
                        onChange={(value) => {
                            if (onChange) {
                                const syntheticEvent = {
                                    target: { value, name: props.name },
                                } as React.ChangeEvent<HTMLInputElement>;
                                onChange(syntheticEvent);
                            }
                        }}
                        onBlur={onBlur}
                        id={inputId}
                        className={inputClasses}
                        placeholder={props.placeholder}
                        required={props.required}
                        disabled={props.disabled}
                        error={error}
                    />
                );
            }

            return (
                <input
                    ref={ref as React.Ref<HTMLInputElement>}
                    id={inputId}
                    type={finalVariant === 'date' ? 'date' : finalVariant === 'time' ? 'time' : props.type || finalVariant}
                    className={inputClasses}
                    {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                />
            );
        };

        return (
            <div className="w-full">
                {label && (
                    <label htmlFor={inputId} className="block text-sm font-medium text-modal-text-secondary mb-1.5">
                        {label}
                        {props.required && <span className="text-corporate-emerald ml-1" aria-label="Campo obligatorio">*</span>}
                    </label>
                )}
                {renderInput()}
                {error && (
                    <p className="mt-1.5 text-sm text-red-500">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1.5 text-sm text-modal-text-secondary">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
