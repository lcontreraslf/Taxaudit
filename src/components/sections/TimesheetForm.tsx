import React, { useState } from 'react';
import { useTimesheetStore } from '../../store/timesheetStore';
import { useAuthStore } from '../../store/authStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { timesheetEntrySchema, calculateDuration } from '../../lib/timesheetSchema';
import type { ServiceType, TimesheetStatus } from '../../types';
import { X } from 'lucide-react';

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

    const [formData, setFormData] = useState({
        date: existingEntry?.date || new Date().toISOString().split('T')[0],
        clientId: existingEntry?.clientId || '',
        projectId: existingEntry?.projectId || '',
        serviceType: existingEntry?.serviceType || '' as ServiceType,
        activity: existingEntry?.activity || '',
        description: existingEntry?.description || '',
        startTime: existingEntry?.startTime || '',
        endTime: existingEntry?.endTime || '',
        duration: existingEntry?.duration || 0,
        billable: existingEntry?.billable ?? true,
        notes: existingEntry?.notes || '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [manualDuration, setManualDuration] = useState(false);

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

    const handleSubmit = (e: React.FormEvent, status: TimesheetStatus = 'borrador') => {
        e.preventDefault();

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
                    return;
                }
            } else {
                addEntry(entryData);
            }

            onClose();
        } catch (error: any) {
            const fieldErrors: Record<string, string> = {};
            error.errors?.forEach((err: any) => {
                const field = err.path[0];
                fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-corporate-darker border border-border-light rounded-xl w-full max-w-4xl">
                {/* Header */}
                <div className="bg-corporate-darker border-b border-border-light px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-text-primary">
                        {editEntryId ? 'Editar Registro' : 'Nueva Entrada'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-text-muted hover:text-text-primary transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={(e) => handleSubmit(e, 'borrador')} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Left Column */}
                        <div className="space-y-3">
                            <Input
                                label="Fecha"
                                variant="text"
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                error={errors.date}
                                required
                            />

                            <Input
                                label="Cliente"
                                variant="select"
                                name="clientId"
                                value={formData.clientId}
                                onChange={handleChange}
                                options={MOCK_CLIENTS}
                                error={errors.clientId}
                                required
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
                            />
                        </div>

                        {/* Right Column */}
                        <div className="space-y-3">
                            <Input
                                label="Actividad"
                                variant="text"
                                name="activity"
                                value={formData.activity}
                                onChange={handleChange}
                                error={errors.activity}
                                placeholder="Ej: Preparación declaración IVA"
                                required
                            />

                            <Input
                                label="Descripción"
                                variant="textarea"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                error={errors.description}
                                placeholder="Describe el trabajo..."
                                required
                            />
                        </div>
                    </div>

                    {/* Time Tracking Row */}
                    <div className="grid grid-cols-3 gap-4 mb-4">
                        <Input
                            label="Inicio"
                            variant="text"
                            type="time"
                            name="startTime"
                            value={formData.startTime}
                            onChange={handleChange}
                            error={errors.startTime}
                            required
                        />
                        <Input
                            label="Fin"
                            variant="text"
                            type="time"
                            name="endTime"
                            value={formData.endTime}
                            onChange={handleChange}
                            error={errors.endTime}
                            required
                        />
                        <Input
                            label="Horas"
                            variant="number"
                            name="duration"
                            value={formData.duration}
                            onChange={handleDurationChange}
                            error={errors.duration}
                            step="0.25"
                            min="0"
                            required
                        />
                    </div>

                    {/* Billable & Notes Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center gap-3 h-10">
                            <input
                                type="checkbox"
                                id="billable"
                                name="billable"
                                checked={formData.billable}
                                onChange={handleChange}
                                className="w-4 h-4 rounded border-border-light bg-corporate-darker text-corporate-emerald focus:ring-2 focus:ring-corporate-emerald"
                            />
                            <label htmlFor="billable" className="text-sm font-medium text-text-secondary">
                                Facturable
                            </label>
                        </div>
                        <Input
                            label="Notas"
                            variant="text"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Observaciones (opcional)"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2 border-t border-border-subtle">
                        <Button type="submit" variant="secondary" size="sm">
                            Guardar Borrador
                        </Button>
                        <Button type="button" variant="primary" size="sm" onClick={(e) => handleSubmit(e, 'enviado')}>
                            Guardar y Enviar
                        </Button>
                        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                            Cancelar
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
