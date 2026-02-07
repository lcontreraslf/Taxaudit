import type { CompanyStats } from '../types';

// Mock data for company statistics
export const mockCompanyStats: CompanyStats = {
    yearsOfExperience: 15,
    clientsServed: 250,
    certifiedSpecialists: 12,
};

// Simulate API call
export const fetchCompanyStats = async (): Promise<CompanyStats> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockCompanyStats);
        }, 500);
    });
};

