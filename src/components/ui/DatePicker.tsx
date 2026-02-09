import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface DatePickerProps {
    value: string;
    onChange: (date: string) => void;
    onClose: () => void;
    position?: { top: number; left: number };
}

export const DatePicker: React.FC<DatePickerProps> = ({ value, onChange, onClose, position }) => {
    const [currentMonth, setCurrentMonth] = useState(() => {
        const date = value ? new Date(value) : new Date();
        return new Date(date.getFullYear(), date.getMonth(), 1);
    });

    const [selectedDate, setSelectedDate] = useState<Date | null>(
        value ? new Date(value) : null
    );

    const pickerRef = useRef<HTMLDivElement>(null);

    // Actualizar el mes actual cuando cambia el valor externamente
    useEffect(() => {
        if (value) {
            const date = new Date(value);
            setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1));
            setSelectedDate(date);
        } else {
            setSelectedDate(null);
        }
    }, [value]);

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

    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
    const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Lunes = 0

    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const weekDays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

    const handleDateClick = (day: number) => {
        const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        setSelectedDate(newDate);
        const formattedDate = newDate.toISOString().split('T')[0];
        onChange(formattedDate);
        onClose();
    };

    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const handleToday = () => {
        const today = new Date();
        setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
        setSelectedDate(today);
        const formattedDate = today.toISOString().split('T')[0];
        onChange(formattedDate);
        onClose();
    };

    const handleClear = () => {
        setSelectedDate(null);
        onChange('');
        onClose();
    };

    const isToday = (day: number) => {
        const today = new Date();
        return (
            day === today.getDate() &&
            currentMonth.getMonth() === today.getMonth() &&
            currentMonth.getFullYear() === today.getFullYear()
        );
    };

    const isSelected = (day: number) => {
        if (!selectedDate) return false;
        return (
            day === selectedDate.getDate() &&
            currentMonth.getMonth() === selectedDate.getMonth() &&
            currentMonth.getFullYear() === selectedDate.getFullYear()
        );
    };

    const days = [];
    // Días vacíos al inicio
    for (let i = 0; i < adjustedFirstDay; i++) {
        days.push(null);
    }
    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
        days.push(day);
    }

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
            className="fixed bg-corporate-darker dark:bg-corporate-darker bg-light-bg-secondary border border-border-light dark:border-border-light border-light-border rounded-xl shadow-2xl z-[60] w-[320px] max-w-[calc(100vw-16px)] sm:w-auto overflow-hidden"
            style={position ? style : { display: 'none' }}
            role="dialog"
            aria-modal="true"
            aria-label="Selector de fecha"
        >
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-border-subtle dark:border-border-subtle border-light-border">
                <button
                    onClick={handlePrevMonth}
                    className="p-1.5 hover:bg-border-subtle dark:hover:bg-border-subtle hover:bg-light-border-subtle rounded-lg text-modal-text-primary dark:text-modal-text-primary text-light-text-primary transition-colors"
                    aria-label="Mes anterior"
                >
                    <ChevronLeft size={18} />
                </button>
                <h3 className="text-sm font-semibold text-modal-text-primary dark:text-modal-text-primary text-light-text-primary">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>
                <button
                    onClick={handleNextMonth}
                    className="p-1.5 hover:bg-border-subtle dark:hover:bg-border-subtle hover:bg-light-border-subtle rounded-lg text-modal-text-primary dark:text-modal-text-primary text-light-text-primary transition-colors"
                    aria-label="Mes siguiente"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            {/* Calendar Grid */}
            <div className="p-3">
                {/* Week days header */}
                <div className="grid grid-cols-7 gap-1 mb-1">
                    {weekDays.map((day) => (
                        <div
                            key={day}
                            className="text-center text-xs font-medium text-modal-text-secondary dark:text-modal-text-secondary text-light-text-muted py-1"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-1">
                    {days.map((day, index) => {
                        if (day === null) {
                            return <div key={`empty-${index}`} className="aspect-square" />;
                        }

                        const isTodayDate = isToday(day);
                        const isSelectedDate = isSelected(day);

                        return (
                            <button
                                key={day}
                                onClick={() => handleDateClick(day)}
                                className={`
                                    aspect-square flex items-center justify-center text-xs font-medium rounded-md transition-all duration-200
                                    ${
                                        isSelectedDate
                                            ? 'bg-button-primary-bg text-white shadow-md'
                                            : isTodayDate
                                            ? 'bg-corporate-emerald/20 text-corporate-emerald border-2 border-corporate-emerald'
                                            : 'text-modal-text-primary dark:text-modal-text-primary text-light-text-primary hover:bg-border-subtle dark:hover:bg-border-subtle hover:bg-light-border-subtle'
                                    }
                                `}
                                aria-label={`Seleccionar día ${day}`}
                                aria-pressed={isSelectedDate}
                            >
                                {day}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-3 py-2 border-t border-border-subtle dark:border-border-subtle border-light-border">
                <button
                    onClick={handleClear}
                    className="px-3 py-1.5 text-xs font-medium text-modal-text-secondary dark:text-modal-text-secondary text-light-text-muted hover:text-modal-text-primary dark:hover:text-modal-text-primary hover:text-light-text-primary transition-colors rounded-lg"
                >
                    Borrar
                </button>
                <button
                    onClick={handleToday}
                    className="px-3 py-1.5 text-xs font-medium text-corporate-emerald hover:bg-corporate-emerald/10 transition-colors rounded-lg"
                >
                    Hoy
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
