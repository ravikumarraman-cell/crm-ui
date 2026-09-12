import { Company } from '../types';
import { INITIAL_COMPANIES } from '../mocks/mockCompanies';

const STORAGE_KEY = 'nithyananda_crm_companies_v1';

export function getStoredCompanies(): Company[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COMPANIES));
      return INITIAL_COMPANIES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_COMPANIES;
  }
}

export function saveStoredCompanies(companies: Company[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(companies));
  } catch (e) {
    console.warn('Unable to save companies to localStorage', e);
  }
}

export async function getCompanies(search = '', industry = 'All'): Promise<Company[]> {
  let list = getStoredCompanies();
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.domain.toLowerCase().includes(s) ||
        c.city.toLowerCase().includes(s)
    );
  }
  if (industry && industry !== 'All') {
    list = list.filter((c) => c.industry === industry);
  }
  return list;
}

export async function createCompany(
  companyData: Omit<Company, 'id' | 'createdAt'>
): Promise<Company> {
  const newCompany: Company = {
    ...companyData,
    id: `comp-${Date.now()}`,
    createdAt: new Date().toISOString().split('T')[0],
  };

  const all = getStoredCompanies();
  const updated = [newCompany, ...all];
  saveStoredCompanies(updated);
  return newCompany;
}
