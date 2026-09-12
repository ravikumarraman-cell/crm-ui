import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCompanies, createCompany } from '../services/companiesService';
import { Company } from '../types';

export const COMPANIES_QUERY_KEY = 'companies';

export function useCompaniesQuery(search = '', industry = 'All') {
  return useQuery({
    queryKey: [COMPANIES_QUERY_KEY, search, industry],
    queryFn: () => getCompanies(search, industry),
  });
}

export function useCreateCompanyMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (companyData: Omit<Company, 'id' | 'createdAt'>) =>
      createCompany(companyData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [COMPANIES_QUERY_KEY] });
    },
  });
}
