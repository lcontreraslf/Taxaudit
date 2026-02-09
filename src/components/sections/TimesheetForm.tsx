import React, { useState, useMemo } from 'react';
import { useTimesheetStore } from '../../store/timesheetStore';
import { useAuthStore } from '../../store/authStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { timesheetEntrySchema, calculateDuration } from '../../lib/timesheetSchema';
import type { ServiceType, TimesheetStatus } from '../../types';
import { X, Calendar, Building2, FileText } from 'lucide-react';

interface TimesheetFormProps {
    onClose: () => void;
    editEntryId?: string;
}

// Mock clients and projects for development
const MOCK_CLIENTS = [
    { value: 'client-1', label: 'Empresa ABC S.A.' },
    { value: 'client-2', label: 'Comercial XYZ Ltda.' },
    { value: 'client-3', label: 'Inversiones DEF SpA' },
];

const MOCK_PROJECTS = [
    { value: 'project-1', label: 'Declaración IVA Mensual', clientId: 'client-1' },
    { value: 'project-2', label: 'Auditoría Anual 2025', clientId: 'client-2' },
    { value: 'project-3', label: 'Planificación Tributaria', clientId: 'client-1' },
    { value: 'project-4', label: 'Contabilidad General', clientId: 'client-3' },
];

const SERVICE_TYPES: { value: ServiceType; label: string }[] = [
    { value: 'auditoria', label: 'Auditoría' },
    { value: 'impuestos', label: 'Impuestos' },
    { value: 'contabilidad', label: 'Contabilidad' },
    { value: 'asesoria', label: 'Asesoría' },
    { value: 'consultoria', label: 'Consultoría' },
    { value: 'otros', label: 'Otros' },
];

export const TimesheetForm: React.FC<TimesheetFormProps> = ({ onClose, editEntryId }) => {
    const { user } = useAuthStore();
    const { addEntry, updateEntry, getEntryById } = useTimesheetStore();

    const existingEntry = editEntryId ? getEntryById(editEntryId) : null;

    // Obtener hora actual en formato HH:mm
    const getCurrentTime = () => {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    };

    const [formData, setFormData] = useState({
        date: existingEntry?.date || new Date().toISOString().split('T')[0],
        clientId: existingEntry?.clientId || '',
        projectId: existingEntry?.projectId || '',
        serviceType: existingEntry?.serviceType || '' as ServiceType,
        activity: existingEntry?.activity || '',
        description: existingEntry?.description || '',
        startTime: existingEntry?.startTime || getCurrentTime(),
        endTime: existingEntry?.endTime || '',
        duration: existingEntry?.duration || 0,
        billable: existingEntry?.billable ?? true,
        notes: existingEntry?.notes || '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [manualDuration, setManualDuration] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filter projects by selected client
    const availableProjects = MOCK_PROJECTS.filter(
        (p) => p.clientId === formData.clientId
    );

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));

        // Clear error for this field
        setErrors((prev) => ({ ...prev, [name]: '' }));

        // Auto-calculate duration when times change
        if (name === 'startTime' || name === 'endTime') {
            const startTime = name === 'startTime' ? value : formData.startTime;
            const endTime = name === 'endTime' ? value : formData.endTime;

            if (startTime && endTime && !manualDuration) {
                const calculatedDuration = calculateDuration(startTime, endTime);
                setFormData((prev) => ({ ...prev, duration: calculatedDuration }));
            }
        }

        // Reset project when client changes
        if (name === 'clientId') {
            setFormData((prev) => ({ ...prev, projectId: '' }));
        }
    };

    const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setManualDuration(true);
        setFormData((prev) => ({ ...prev, duration: parseFloat(e.target.value) || 0 }));
        setErrors((prev) => ({ ...prev, duration: '' }));
    };

    // Validar si todos los campos obligatorios están completos
    const isFormValid = useMemo(() => {
        return !!(
            formData.date &&
            formData.clientId &&
            formData.projectId &&
            formData.serviceType &&
            formData.description &&
            formData.startTime &&
            formData.endTime
        );
    }, [formData]);

    const handleSubmit = async (e: React.FormEvent, status: TimesheetStatus = 'borrador') => {
        e.preventDefault();

        if (status === 'enviado' && !isFormValid) {
            // Mostrar errores de validación
            const entryData = {
                ...formData,
                userId: user?.id || '1',
                status,
            };
            try {
                timesheetEntrySchema.parse(entryData);
            } catch (error: any) {
                const fieldErrors: Record<string, string> = {};
                error.errors?.forEach((err: any) => {
                    const field = err.path[0];
                    fieldErrors[field] = err.message;
                });
                setErrors(fieldErrors);
            }
            return;
        }

        setIsSubmitting(true);

        // Simular delay de API para mostrar spinner
        await new Promise(resolve => setTimeout(resolve, 500));

        const entryData = {
            ...formData,
            userId: user?.id || '1',
            status,
        };

        try {
            timesheetEntrySchema.parse(entryData);

            if (editEntryId) {
                const success = updateEntry(editEntryId, entryData);
                if (!success) {
                    alert('No se puede editar una entrada que no está en borrador');
                    setIsSubmitting(false);
                    return;
                }
            } else {
                addEntry(entryData);
            }

            setIsSubmitting(false);
            onClose();
        } catch (error: any) {
            const fieldErrors: Record<string, string> = {};
            error.errors?.forEach((err: any) => {
                const field = err.path[0];
                fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
            setIsSubmitting(false);
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 transition-opacity duration-200"
            onClick={onClose}
            aria-label="Cerrar modal"
        >
            <div 
                className="bg-corporate-darker border border-border-light rounded-xl w-full max-w-2xl max-h-[95vh] overflow-y-auto shadow-2xl transform transition-all duration-300 scale-100"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                {/* Header */}
                <div className="bg-corporate-darker border-b border-border-light px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 bg-corporate-darker z-10 shadow-sm">
                    <h2 id="modal-title" className="text-lg sm:text-xl font-bold text-modal-text-primary font-sans">
                        {editEntryId ? 'Editar Registro' : 'Nueva Entrada'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-modal-text-secondary hover:text-modal-text-primary transition-colors p-1 hover:bg-border-subtle rounded-lg"
                        aria-label="Cerrar modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={(e) => handleSubmit(e, 'borrador')} className="p-4 sm:p-6 space-y-6">
                    {/* Sección 1: Información Básica */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 pb-3 border-b border-border-subtle">
                            <Calendar className="w-5 h-5 text-corporate-emerald flex-shrink-0" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Input
                                label="Fecha"
                                variant="text"
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                error={errors.date}
                                required
                                aria-label="Fecha del registro"
                            />
                            <Input
                                label="Hora Inicio"
                                variant="text"
                                type="time"
                                name="startTime"
                                value={formData.startTime}
                                onChange={handleChange}
                                error={errors.startTime}
                                required
                                aria-label="Hora de inicio"
                            />
                            <Input
                                label="Hora Fin"
                                variant="text"
                                type="time"
                                name="endTime"
                                value={formData.endTime}
                                onChange={handleChange}
                                error={errors.endTime}
                                required
                                aria-label="Hora de fin"
                            />
                        </div>
                    </div>

                    {/* Sección 2: Cliente y Proyecto */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 pb-3 border-b border-border-subtle">
                            <Building2 className="w-5 h-5 text-corporate-emerald flex-shrink-0" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Input
                                label="Cliente"
                                variant="select"
                                name="clientId"
                                value={formData.clientId}
                                onChange={handleChange}
                                options={MOCK_CLIENTS}
                                error={errors.clientId}
                                required
                                aria-label="Seleccionar cliente"
                            />
                            <Input
                                label="Proyecto"
                                variant="select"
                                name="projectId"
                                value={formData.projectId}
                                onChange={handleChange}
                                options={availableProjects}
                                error={errors.projectId}
                                required
                                disabled={!formData.clientId}
                                aria-label="Seleccionar proyecto"
                            />
                            <Input
                                label="Tipo de Servicio"
                                variant="select"
                                name="serviceType"
                                value={formData.serviceType}
                                onChange={handleChange}
                                options={SERVICE_TYPES}
                                error={errors.serviceType}
                                required
                                aria-label="Seleccionar tipo de servicio"
                            />
                        </div>
                    </div>

                    {/* Sección 3: Descripción */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 pb-3 border-b border-border-subtle">
                            <FileText className="w-5 h-5 text-corporate-emerald flex-shrink-0" />
                        </div>
                        <Input
                            label="Descripción"
                            variant="textarea"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            error={errors.description}
                            placeholder="Describe detalladamente el trabajo realizado..."
                            required
                            aria-label="Descripción del trabajo"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border-subtle">
                        <Button 
                            type="submit" 
                            variant="secondary" 
                            size="md" 
                            className="w-full sm:w-auto order-2 sm:order-1"
                            disabled={isSubmitting}
                        >
                            Guardar Borrador
                        </Button>
                        <Button 
                            type="button" 
                            variant="primary" 
                            size="md" 
                            onClick={(e) => handleSubmit(e, 'enviado')} 
                            className="w-full sm:w-auto order-1 sm:order-2"
                            disabled={!isFormValid || isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <LoadingSpinner size="sm" />
                                    Enviando...
                                </>
                            ) : (
                                'Guardar y Enviar'
                            )}
                        </Button>
                        <Button 
                            type="button" 
                            variant="ghost" 
                            size="md" 
                            onClick={onClose} 
                            className="w-full sm:w-auto order-3"
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
