export type LifecycleStage =
  | 'Subscriber'
  | 'Lead'
  | 'Marketing Qualified Lead'
  | 'Sales Qualified Lead'
  | 'Opportunity'
  | 'Customer'
  | 'Evangelist'
  | 'Other';

export type LeadStatus =
  | 'New'
  | 'Open'
  | 'In Progress'
  | 'Open Deal'
  | 'Unqualified'
  | 'Attempted to Contact'
  | 'Connected'
  | 'Bad Timing';

export type ContactPriority = 'high' | 'medium' | 'low';

export interface ContactActivity {
  id: string;
  type: 'note' | 'email' | 'call' | 'task' | 'meeting';
  title: string;
  content: string;
  createdAt: string;
  author: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  owner?: string;
  lifecycleStage?: LifecycleStage;
  leadStatus?: LeadStatus;
  priority?: ContactPriority;
  lastActivityDate?: string;
  createDate: string;
  company?: string;
  gender?: string;
  avatarBg?: string;
  statusBanner?: string;
  bounced?: boolean;
  activities?: ContactActivity[];
  notes?: string;
}

export interface ContactsFilterState {
  search: string;
  contactOwner: string;
  createDateRange: string;
  lastActivityRange: string;
  leadStatus: string;
  advancedFilters: boolean;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export interface ContactsPaginationState {
  pageIndex: number;
  pageSize: number;
  totalCount: number;
}

export interface Company {
  id: string;
  name: string;
  domain: string;
  industry: string;
  employees: number;
  city: string;
  country: string;
  createdAt: string;
  phone?: string;
}

export type DealStage =
  | 'Qualified to Buy'
  | 'Presentation Scheduled'
  | 'Decision Maker Bought-In'
  | 'Contract Sent'
  | 'Closed Won';

export interface Deal {
  id: string;
  title: string;
  company: string;
  amount: number;
  stage: DealStage;
  closeDate: string;
  owner: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export type CrmModule = 'home' | 'Contacts' | 'Calls' | 'Companies' | 'Deals' | 'Programs' | 'analytics';

export type CallStatus = 'ready' | 'incoming' | 'calling' | 'connected' | 'wrap-up';
export type CallView = 'workspace' | 'overview' | 'history' | 'insights' | 'operations' | 'admin' | 'record';
export type HistoryFilter = 'All' | 'Needs follow-up' | 'Meetings' | 'No answer' | 'Voicemails' | 'Softphone' | 'Uncontacted';
export type ActivityKind = 'Call log' | 'Voicemail' | 'Softphone call' | 'Uncontacted';
export type ReportFilter = 'All activity' | 'Connected' | 'Needs follow-up' | 'Meetings';

export interface CallRecord {
  id: string;
  contactId?: string;
  initials: string;
  name: string;
  company: string;
  title: string;
  phone: string;
  connection: string;
  outcome: string;
  notes: string;
  duration: string;
  time: string;
  followUp: boolean;
  direction?: 'Inbound' | 'Outbound';
  source?: 'Direct line' | 'Priority queue' | 'Sequence';
  recordingStatus?: 'Recorded' | 'No recording' | 'Consent pending';
  consent?: 'Captured' | 'Not required' | 'Pending';
  syncStatus?: 'Synced' | 'Queued' | 'Needs review';
  owner?: string;
  quality?: number;
  summaryApproved?: boolean;
  automation?: 'Sequence paused' | 'Meeting suggested' | 'Follow-up created' | 'None';
  activityKind?: ActivityKind;
}

export interface FollowThroughTask {
  id: string;
  contactName: string;
  title: string;
  due: string;
  completed: boolean;
}

export interface PolicyConfig {
  recordingNotice: boolean;
  transcriptScope: 'Restricted' | 'Team leads';
  retentionDays: 90 | 180 | 365;
  routingMode: 'Assigned owner' | 'Skills match' | 'Team overflow';
}
