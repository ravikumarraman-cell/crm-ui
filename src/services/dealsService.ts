import { Deal, DealStage } from '../types';
import { INITIAL_DEALS } from '../mocks/mockDeals';

const STORAGE_KEY = 'nithyananda_crm_deals_v1';

export function getStoredDeals(): Deal[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEALS));
      return INITIAL_DEALS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_DEALS;
  }
}

export function saveStoredDeals(deals: Deal[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
  } catch (e) {
    console.warn('Unable to save deals to localStorage', e);
  }
}

export async function getDeals(): Promise<Deal[]> {
  return getStoredDeals();
}

export async function createDeal(
  dealData: Omit<Deal, 'id'>
): Promise<Deal> {
  const newDeal: Deal = {
    ...dealData,
    id: `deal-${Date.now()}`,
  };

  const all = getStoredDeals();
  const updated = [newDeal, ...all];
  saveStoredDeals(updated);
  return newDeal;
}

export async function updateDealStage(
  id: string,
  newStage: DealStage
): Promise<Deal | null> {
  const all = getStoredDeals();
  let updated: Deal | null = null;
  const list = all.map((d) => {
    if (d.id === id) {
      updated = { ...d, stage: newStage };
      return updated;
    }
    return d;
  });
  saveStoredDeals(list);
  return updated;
}

export async function deleteDeal(id: string): Promise<boolean> {
  const all = getStoredDeals();
  saveStoredDeals(all.filter((d) => d.id !== id));
  return true;
}
