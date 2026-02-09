import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Calendar } from 'lucide-react';
import { DatePicker } from './DatePicker';

interface CustomDateInputProps {
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    id?: string;
    className?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
}

export const CustomDateInput: React.FC<CustomDateInputProps> = ({
    value,
    onChange,
    onBlur,
    id,
    className = '',
    placeholder,
    required,
    disabled,
    error,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const inputRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState<{ top: number; left: number } | undefined>();

    const updatePosition = React.useCallback(() => {
        if (!inputRef.current) return;
        
        const rect = inputRef.current.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
            const pickerWidth = 320;
            const pickerHeight = 340; // Altura aproximada del picker (reducida)
        const padding = 8;
        
        // Calcular posición inicial: justo debajo del input, alineado a la izquierda
        let left = rect.left;
        let top = rect.bottom + padding;
        
        // Ajustar horizontalmente si se sale por la derecha
        if (left + pickerWidth > viewportWidth - padding) {
            // Intentar alinear a la derecha del input
            left = rect.right - pickerWidth;
            // Si aún se sale, ponerlo al borde derecho con padding
            if (left < padding) {
                left = viewportWidth - pickerWidth - padding;
            }
        }
        
        // Ajustar si se sale por la izquierda
        if (left < padding) {
            left = padding;
        }
        
        // Ajustar verticalmente si no hay espacio abajo
        if (top + pickerHeight > viewportHeight - padding) {
            // Intentar mostrar arriba del input
            top = rect.top - pickerHeight - padding;
            // Si tampoco cabe arriba, centrar verticalmente en el viewport
            if (top < padding) {
                top = Math.max(padding, (viewportHeight - pickerHeight) / 2);
            }
        }
        
        // Asegurar que no se salga por ningún lado
        left = Math.max(padding, Math.min(left, viewportWidth - pickerWidth - padding));
        top = Math.max(padding, Math.min(top, viewportHeight - pickerHeight - padding));
        
        setPosition({
            top: top,
            left: left,
        });
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            // Usar requestAnimationFrame para asegurar que el DOM esté actualizado
            requestAnimationFrame(updatePosition);
            
            // Actualizar posición cuando se hace scroll o se redimensiona la ventana
            window.addEventListener('scroll', updatePosition, true);
            window.addEventListener('resize', updatePosition);
            
            return () => {
                window.removeEventListener('scroll', updatePosition, true);
                window.removeEventListener('resize', updatePosition);
            };
        } else {
            setPosition(undefined);
        }
    }, [isOpen, updatePosition]);

    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    const handleInputClick = () => {
        if (!disabled) {
            setIsOpen(true);
        }
    };

    const handleDateChange = (date: string) => {
        onChange(date);
        setIsOpen(false);
    };

    const handleClose = () => {
        setIsOpen(false);
        if (onBlur) {
            onBlur();
        }
    };

    return (
        <div className="relative w-full" ref={inputRef}>
            <div
                onClick={handleInputClick}
                className={`
                    w-full px-4 py-2 bg-border-subtle dark:bg-border-subtle bg-light-bg-secondary 
                    border border-border-light dark:border-border-light border-light-border rounded-lg 
                    transition-all duration-200 
                    focus-within:outline-none focus-within:ring-1 focus-within:ring-corporate-emerald focus-within:border-corporate-emerald
                    text-modal-text-primary dark:text-modal-text-primary text-light-text-primary 
                    placeholder-modal-text-disabled dark:placeholder-modal-text-disabled placeholder-light-text-muted
                    cursor-pointer flex items-center justify-between
                    ${error ? 'border-red-500 focus-within:ring-red-500 focus-within:border-red-500' : ''}
                    ${disabled ? 'opacity-60 cursor-not-allowed' : ''}
                    ${className}
                `}
                role="button"
                aria-label={placeholder || 'Seleccionar fecha'}
                aria-expanded={isOpen}
                tabIndex={disabled ? -1 : 0}
                onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
                        e.preventDefault();
                        setIsOpen(true);
                    }
                }}
            >
                <span className={value ? 'text-modal-text-primary' : 'text-modal-text-disabled dark:text-modal-text-disabled text-light-text-muted'}>
                    {value ? formatDate(value) : placeholder || 'Seleccionar fecha'}
                </span>
                <Calendar className="w-5 h-5 text-modal-text-disabled dark:text-modal-text-disabled text-light-text-muted flex-shrink-0" />
            </div>
            {isOpen && (
                <DatePicker
                    value={value}
                    onChange={handleDateChange}
                    onClose={handleClose}
                    position={position}
                />
            )}
        </div>
    );
};
