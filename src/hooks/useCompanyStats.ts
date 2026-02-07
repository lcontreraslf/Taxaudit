import { useQuery } from '@tanstack/react-query';
import type { CompanyStats } from '../types';
import { fetchCompanyStats } from '../api/mockData';

export const useCompanyStats = () => {
    return useQuery<CompanyStats>({
        queryKey: ['companyStats'],
        queryFn: fetchCompanyStats,
    });
};

