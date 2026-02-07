import { z } from 'zod';

// Service type enum
export const serviceTypeSchema = z.enum([
    'auditoria',
    'impuestos',
    'contabilidad',
    'asesoria',
    'consultoria',
    'otros'
]);

// Timesheet status enum
export const timesheetStatusSchema = z.enum([
    'borrador',
    'enviado',
    'aprobado'
]);

// Helper function to calculate duration from start and end times
export const calculateDuration = (startTime: string, endTime: string): number => {
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);

    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;

    const durationMinutes = endMinutes - startMinutes;
    return Math.round((durationMinutes / 60) * 100) / 100; // Round to 2 decimals
};

// Timesheet entry schema
export const timesheetEntrySchema = z.object({
    id: z.string().optional(), // Optional for new entries
    userId: z.string().min(1, 'Usuario es requerido'),
    clientId: z.string().min(1, 'Cliente es requerido'),
    projectId: z.string().min(1, 'Proyecto es requerido'),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha inválido'),
    serviceType: serviceTypeSchema,
    activity: z.string().min(3, 'Actividad debe tener al menos 3 caracteres'),
    description: z.string().min(10, 'Descripción debe tener al menos 10 caracteres'),
    startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:mm)'),
    endTime: z.string().regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:mm)'),
    duration: z.number().positive('Duración debe ser positiva'),
    billable: z.boolean(),
    status: timesheetStatusSchema,
    approvedBy: z.string().optional(),
    approvedAt: z.string().optional(),
    notes: z.string().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
}).refine(
    (data) => {
        // Validate that end time is after start time
        const [startHour, startMin] = data.startTime.split(':').map(Number);
        const [endHour, endMin] = data.endTime.split(':').map(Number);
        const startMinutes = startHour * 60 + startMin;
        const endMinutes = endHour * 60 + endMin;
        return endMinutes > startMinutes;
    },
    {
        message: 'Hora de fin debe ser posterior a hora de inicio',
        path: ['endTime'],
    }
);

export type TimesheetEntryInput = z.infer<typeof timesheetEntrySchema>;
