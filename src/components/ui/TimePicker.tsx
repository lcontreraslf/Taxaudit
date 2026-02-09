import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Clock, X } from 'lucide-react';

interface TimePickerProps {
    value: string;
    onChange: (time: string) => void;
    onClose: () => void;
    position?: { top: number; left: number };
}

export const TimePicker: React.FC<TimePickerProps> = ({ value, onChange, onClose, position }) => {
    const [hours, setHours] = useState(() => {
        if (value) {
            return parseInt(value.split(':')[0]) || 0;
        }
        return new Date().getHours();
    });

    const [minutes, setMinutes] = useState(() => {
        if (value) {
            return parseInt(value.split(':')[1]) || 0;
        }
        return new Date().getMinutes();
    });

    const pickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    const handleHourChange = (hour: number) => {
        setHours(hour);
        const formattedTime = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        onChange(formattedTime);
    };

    const handleMinuteChange = (minute: number) => {
        setMinutes(minute);
        const formattedTime = `${hours.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        onChange(formattedTime);
    };

    const handleConfirm = () => {
        const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        onChange(formattedTime);
        onClose();
    };

    const hoursList = Array.from({ length: 24 }, (_, i) => i);
    const minutesList = Array.from({ length: 60 }, (_, i) => i);

    const style: React.CSSProperties = position
        ? {
              position: 'fixed',
              top: `${position.top}px`,
              left: `${position.left}px`,
              zIndex: 60,
          }
        : {};

    const pickerContent = (
        <div
            ref={pickerRef}
            className="fixed bg-corporate-darker dark:bg-corporate-darker bg-light-bg-secondary border border-border-light dark:border-border-light border-light-border rounded-xl shadow-2xl z-[60] w-[280px] max-w-[calc(100vw-16px)] sm:w-auto overflow-hidden"
            style={position ? style : { display: 'none' }}
            role="dialog"
            aria-modal="true"
            aria-label="Selector de hora"
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border-subtle dark:border-border-subtle border-light-border">
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-corporate-emerald" />
                    <h3 className="text-base font-semibold text-modal-text-primary dark:text-modal-text-primary text-light-text-primary">
                        Seleccionar Hora
                    </h3>
                </div>
                <button
                    onClick={onClose}
                    className="p-1 hover:bg-border-subtle dark:hover:bg-border-subtle hover:bg-light-border-subtle rounded-lg text-modal-text-secondary dark:text-modal-text-secondary text-light-text-muted hover:text-modal-text-primary dark:hover:text-modal-text-primary transition-colors"
                    aria-label="Cerrar"
                >
                    <X size={18} />
                </button>
            </div>

            {/* Time Selectors */}
            <div className="p-4">
                <div className="flex items-center justify-center gap-4">
                    {/* Hours */}
                    <div className="flex flex-col items-center">
                        <label className="text-xs font-medium text-modal-text-secondary dark:text-modal-text-secondary text-light-text-muted mb-2">
                            Horas
                        </label>
                        <div className="max-h-[200px] overflow-y-auto rounded-lg [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-border-subtle [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                            {hoursList.map((hour) => (
                                <button
                                    key={hour}
                                    onClick={() => handleHourChange(hour)}
                                    className={`
                                        w-16 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
                                        ${
                                            hours === hour
                                                ? 'bg-button-primary-bg text-white shadow-md'
                                                : 'text-modal-text-primary dark:text-modal-text-primary text-light-text-primary hover:bg-border-subtle dark:hover:bg-border-subtle hover:bg-light-border-subtle'
                                        }
                                    `}
                                >
                                    {hour.toString().padStart(2, '0')}
                                </button>
                            ))}
                        </div>
                    </div>

                    <span className="text-2xl font-bold text-modal-text-primary dark:text-modal-text-primary text-light-text-primary mt-8">
                        :
                    </span>

                    {/* Minutes */}
                    <div className="flex flex-col items-center">
                        <label className="text-xs font-medium text-modal-text-secondary dark:text-modal-text-secondary text-light-text-muted mb-2">
                            Minutos
                        </label>
                        <div className="max-h-[200px] overflow-y-auto rounded-lg [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-border-subtle [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                            {minutesList.map((minute) => (
                                <button
                                    key={minute}
                                    onClick={() => handleMinuteChange(minute)}
                                    className={`
                                        w-16 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200
                                        ${
                                            minutes === minute
                                                ? 'bg-button-primary-bg text-white shadow-md'
                                                : 'text-modal-text-primary dark:text-modal-text-primary text-light-text-primary hover:bg-border-subtle dark:hover:bg-border-subtle hover:bg-light-border-subtle'
                                        }
                                    `}
                                >
                                    {minute.toString().padStart(2, '0')}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2 p-4 border-t border-border-subtle dark:border-border-subtle border-light-border">
                <button
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-modal-text-secondary dark:text-modal-text-secondary text-light-text-muted hover:text-modal-text-primary dark:hover:text-modal-text-primary transition-colors rounded-lg"
                >
                    Cancelar
                </button>
                <button
                    onClick={handleConfirm}
                    className="px-4 py-2 text-sm font-medium bg-button-primary-bg text-white hover:bg-[#4A75E6] transition-colors rounded-lg shadow-md"
                >
                    Confirmar
                </button>
            </div>
        </div>
    );

    // Renderizar usando portal si hay posición, sino renderizar normalmente
    if (position && typeof document !== 'undefined') {
        return createPortal(pickerContent, document.body);
    }
    
    return pickerContent;
};
