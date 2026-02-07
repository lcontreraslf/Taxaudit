// User types
export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'usuario';
    projectIds: string[];
    createdAt: string;
}

// Client types
export interface Client {
    id: string;
    name: string;
    rut: string;
    email: string;
    phone: string;
    createdAt: string;
}

// Project types
export interface Project {
    id: string;
    name: string;
    description: string;
    clientId: string;
    status: 'active' | 'closed';
    createdAt: string;
}

// Time Entry types
export type ServiceType =
    | 'auditoria'      // Auditoría
    | 'impuestos'      // Impuestos
    | 'contabilidad'   // Contabilidad
    | 'asesoria'       // Asesoría
    | 'consultoria'    // Consultoría
    | 'otros';         // Otros

export type TimesheetStatus =
    | 'borrador'   // Draft - editable
    | 'enviado'    // Submitted - awaiting approval
    | 'aprobado';  // Approved

export interface TimeEntry {
    id: string;
    userId: string;
    clientId: string;
    projectId: string;
    date: string; // ISO date string (YYYY-MM-DD)
    serviceType: ServiceType;
    activity: string; // Task/activity name
    description: string; // Detailed description
    startTime: string; // HH:mm format
    endTime: string; // HH:mm format
    duration: number; // in decimal hours (e.g., 2.5 for 2h 30m)
    billable: boolean;
    status: TimesheetStatus;
    approvedBy?: string; // User ID of approver
    approvedAt?: string; // ISO datetime
    notes?: string; // Internal observations
    createdAt: string;
    updatedAt: string;
}

// Auth types
export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    setUser: (user: User | null) => void;
}

// Theme types
export interface ThemeState {
    isDarkMode: boolean;
    toggleTheme: () => void;
}
