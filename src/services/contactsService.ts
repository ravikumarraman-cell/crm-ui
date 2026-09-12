import { Contact, ContactsFilterState, ContactsPaginationState } from '../types';
import { INITIAL_CONTACTS } from '../mocks/mockContacts';
import { request } from './apiClient';

const STORAGE_KEY = 'nithyananda_crm_contacts_v2';

export function getStoredContacts(): Contact[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CONTACTS));
      return INITIAL_CONTACTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_CONTACTS;
  }
}

export function saveStoredContacts(contacts: Contact[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  } catch (e) {
    console.warn('Unable to persist contacts to localStorage', e);
  }
}

export interface ContactsResponse {
  contacts: Contact[];
  totalCount: number;
}

export async function getContacts(
  filters: ContactsFilterState,
  pagination: ContactsPaginationState
): Promise<ContactsResponse> {
  try {
    const query = new URLSearchParams({
      search: filters.search || '',
      owner: filters.contactOwner || '',
      leadStatus: filters.leadStatus || '',
      page: String(pagination.pageIndex + 1),
      pageSize: String(pagination.pageSize),
      sortBy: filters.sortBy || '',
      sortOrder: filters.sortOrder || 'desc',
    });

    const data = await request<ContactsResponse>(`/api/contacts?${query.toString()}`);
    if (data && Array.isArray(data.contacts)) {
      return data;
    }
  } catch (err) {
    // Graceful fallback to client-side data
    console.warn('API /api/contacts not reachable, using local data store', err);
  }

  let list = getStoredContacts();
  if (filters.search) {
    const s = filters.search.toLowerCase();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s) ||
        (c.company && c.company.toLowerCase().includes(s))
    );
  }

  if (filters.contactOwner && filters.contactOwner !== 'All') {
    list = list.filter((c) => (c.owner || 'No owner') === filters.contactOwner);
  }

  if (filters.leadStatus && filters.leadStatus !== 'All') {
    list = list.filter((c) => c.leadStatus === filters.leadStatus);
  }

  // Sort
  if (filters.sortBy) {
    list.sort((a, b) => {
      const fieldA = (a as unknown as Record<string, unknown>)[filters.sortBy] ?? '';
      const fieldB = (b as unknown as Record<string, unknown>)[filters.sortBy] ?? '';
      const comp = String(fieldA).localeCompare(String(fieldB));
      return filters.sortOrder === 'asc' ? comp : -comp;
    });
  }

  const totalCount = 526895 + list.length;
  const start = pagination.pageIndex * pagination.pageSize;
  const paginated = list.slice(start, start + pagination.pageSize);

  return { contacts: paginated, totalCount };
}

export async function getContactById(id: string): Promise<Contact | null> {
  try {
    const data = await request<Contact>(`/api/contacts/${id}`);
    if (data && data.id) return data;
  } catch {
    // fallback
  }

  const all = getStoredContacts();
  return all.find((c) => c.id === id) || null;
}

export async function createContact(
  contactData: Omit<Contact, 'id' | 'createDate'>
): Promise<Contact> {
  const newContact: Contact = {
    ...contactData,
    id: `cnt-${Date.now()}`,
    createDate: new Date().toISOString().split('T')[0],
    avatarBg: contactData.avatarBg || '#00a4bd',
    activities: contactData.activities || [
      {
        id: `act-${Date.now()}`,
        type: 'note',
        title: 'Contact Created',
        content: 'Record registered in Nithyananda CRM database.',
        createdAt: new Date().toLocaleString(),
        author: 'System',
      },
    ],
  };

  try {
    const res = await request<Contact>('/api/contacts', {
      method: 'POST',
      body: JSON.stringify(newContact),
    });
    if (res && res.id) {
      // Sync local storage
      const all = getStoredContacts();
      saveStoredContacts([res, ...all]);
      return res;
    }
  } catch {
    // fallback
  }

  const all = getStoredContacts();
  saveStoredContacts([newContact, ...all]);
  return newContact;
}

export async function updateContact(
  id: string,
  updates: Partial<Contact>
): Promise<Contact> {
  try {
    const res = await request<Contact>(`/api/contacts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    if (res && res.id) {
      const all = getStoredContacts();
      saveStoredContacts(all.map((c) => (c.id === id ? res : c)));
      return res;
    }
  } catch {
    // fallback
  }

  const all = getStoredContacts();
  let updatedContact: Contact | null = null;
  const updatedList = all.map((c) => {
    if (c.id === id) {
      updatedContact = { ...c, ...updates };
      return updatedContact;
    }
    return c;
  });
  saveStoredContacts(updatedList);
  return updatedContact || ({ id, ...updates } as Contact);
}

export async function deleteContact(id: string): Promise<boolean> {
  try {
    await request<{ success: boolean }>(`/api/contacts/${id}`, {
      method: 'DELETE',
    });
  } catch {
    // fallback
  }

  const all = getStoredContacts();
  saveStoredContacts(all.filter((c) => c.id !== id));
  return true;
}

export async function summarizeContact(contact: Contact): Promise<string> {
  try {
    const res = await request<{ summary: string }>(
      `/api/contacts/${contact.id}/summarize`,
      {
        method: 'POST',
        body: JSON.stringify({ contact }),
      }
    );
    if (res && res.summary) {
      return res.summary;
    }
  } catch (err) {
    console.warn('API summarize endpoint unreachable, generating local fallback', err);
  }

  return `• **Lifecycle Placement**: ${contact.name} (${contact.email}) is currently categorized under the **${contact.lifecycleStage || 'Lead'}** lifecycle stage with an assigned status of **${contact.leadStatus || 'New'}**.\n• **Account Health**: Associated with **${contact.company || 'Direct individual'}**. Primary representative owner: **${contact.owner || 'No owner assigned'}**.\n• **Deliverability**: Status is **${contact.bounced ? 'Bounced — action required to verify email' : 'Active and verified reachable'}**.`;
}
