import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
  summarizeContact,
} from '../services/contactsService';

export {
  getContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
  summarizeContact,
};
import { Contact, ContactsFilterState, ContactsPaginationState } from '../types';

export const CONTACTS_QUERY_KEY = 'contacts';
export const CONTACT_DETAIL_KEY = 'contact_detail';

export function useContactsQuery(
  filters: ContactsFilterState,
  pagination: ContactsPaginationState
) {
  return useQuery({
    queryKey: [CONTACTS_QUERY_KEY, filters, pagination],
    queryFn: () => getContacts(filters, pagination),
    staleTime: 10000,
  });
}

export function useContactDetailQuery(id: string | null) {
  return useQuery({
    queryKey: [CONTACT_DETAIL_KEY, id],
    queryFn: () => (id ? getContactById(id) : null),
    enabled: Boolean(id),
  });
}

export function useCreateContactMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newContact: Omit<Contact, 'id' | 'createDate'>) =>
      createContact(newContact),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CONTACTS_QUERY_KEY] });
    },
  });
}

export function useUpdateContactMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Contact> }) =>
      updateContact(id, updates),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [CONTACTS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [CONTACT_DETAIL_KEY, variables.id] });
    },
  });
}

export function useDeleteContactMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [CONTACTS_QUERY_KEY] });
    },
  });
}

export function useSummarizeContactMutation() {
  return useMutation({
    mutationFn: (contact: Contact) => summarizeContact(contact),
  });
}
