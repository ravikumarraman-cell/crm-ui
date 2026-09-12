export type ProgramStage =
  | 'Enquiry'
  | 'Application'
  | 'Screening'
  | 'Approved'
  | 'Onboarding'
  | 'Active seva'
  | 'Completed'
  | 'On hold'
  | 'Dropped';

export type ProgramMode = 'Physical' | 'Online';

export interface ProgramParticipant {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  mode: ProgramMode;
  stage: ProgramStage;
  season: string;
  owner: string;
  signupDate: string;
  days: number;
  att: number;
  sess: number;
  seva: number;
  avatarBg: string;
  paid: number;
  due: number;
}

export interface ProgramFieldGroupItem {
  label: string;
  value: string;
}

export interface ProgramFieldGroup {
  name: string;
  fields: ProgramFieldGroupItem[];
}

export interface ProgramTimelineItem {
  title: string;
  detail: string;
  date: string;
  actor: string;
  dot: string;
  halo: string;
}

export interface ProgramAttendanceRecord {
  title: string;
  date: string;
  mode: ProgramMode;
  duration: string;
  status: 'Present' | 'Late' | 'Absent' | 'Upcoming';
  bg: string;
  fg: string;
  dot: string;
}

export interface ProgramDocumentItem {
  name: string;
  meta: string;
  status: 'Verified' | 'Pending' | 'Missing';
  bg: string;
  fg: string;
}

export interface ProgramPaymentItem {
  item: string;
  date: string;
  method: string;
  amount: string;
  status: 'Paid' | 'Due' | 'Waived';
  bg: string;
  fg: string;
}

export interface ProgramAssessmentItem {
  name: string;
  score: string;
  width: string;
  color: string;
  date: string;
  reviewer: string;
}

export interface ProgramTaskItem {
  id: string;
  title: string;
  due: string;
  owner: string;
}

export interface ProgramCommsItem {
  channel: 'Email' | 'WhatsApp' | 'Call';
  subject: string;
  date: string;
  preview: string;
  bg: string;
  fg: string;
}

export type ProgramTab = 'overview' | 'signups' | 'pipeline' | 'seasons';

export interface ProgramDetailData {
  id: string;
  name: string;
  email: string;
  city: string;
  mode: ProgramMode;
  season: string;
  initials: string;
  avatarBg: string;
  stage: ProgramStage;
  stageBg: string;
  stageFg: string;
  modeDot: string;
  attLabel: string;
  attColor: string;
  seasonsLabel: string;
  sevaHours: string;
  daysInStage: number;
  stageSince: string;
  contactFields: ProgramFieldGroupItem[];
  otherPrograms: { name: string }[];
  fieldGroups: ProgramFieldGroup[];
  timeline: ProgramTimelineItem[];
  attendanceStats: { label: string; value: string | number; color: string }[];
  attendance: ProgramAttendanceRecord[];
  notes: { author: string; date: string; text: string }[];
  documents: ProgramDocumentItem[];
  paidTotal: string;
  dueTotal: string;
  dueColor: string;
  payments: ProgramPaymentItem[];
  assessments: ProgramAssessmentItem[];
  tasks: ProgramTaskItem[];
  comms: ProgramCommsItem[];
}
