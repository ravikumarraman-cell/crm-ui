import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface Contact {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  owner?: string;
  lifecycleStage?: string;
  leadStatus?: string;
  priority?: string;
  lastActivityDate?: string;
  createDate: string;
  company?: string;
  gender?: string;
  avatarBg?: string;
  statusBanner?: string;
  bounced?: boolean;
  activities?: Array<{
    id: string;
    type: string;
    title: string;
    content: string;
    createdAt: string;
    author: string;
  }>;
  notes?: string;
}

let serverContacts: Contact[] = [
  {
    id: 'ps-14',
    name: 'Kavitha Rao',
    email: 'kavitha.rao@example.org',
    phoneNumber: '+91 96320 88014',
    owner: 'Seva Desk',
    lifecycleStage: 'Lead',
    leadStatus: 'New',
    priority: 'high',
    lastActivityDate: '2026-02-27 10:45 AM IST',
    createDate: '2026-02-27',
    company: 'Mysuru Sangha',
    gender: 'Female',
    avatarBg: '#d9f99d',
    notes: 'Submitted online enquiry for Paramashiva Sena Feb 2026 Online season.',
    activities: [
      {
        id: 'act-14-1',
        type: 'note',
        title: 'Program Enquiry Logged',
        content: 'Enquired about Paramashiva Sena online participation details and study schedule from Mysuru.',
        createdAt: '2026-02-27 10:45 AM IST',
        author: 'Seva Desk',
      },
    ],
  },
  {
    id: 'ps-01',
    name: 'Ravi Shankar Menon',
    email: 'ravi.menon@example.org',
    phoneNumber: '+91 98450 22119',
    owner: 'Anand Kumar',
    lifecycleStage: 'Customer',
    leadStatus: 'Connected',
    priority: 'high',
    lastActivityDate: '2026-02-26 04:30 PM IST',
    createDate: '2026-01-12',
    company: 'Nithyananda University',
    gender: 'Male',
    avatarBg: '#fde68a',
    notes: 'Lead volunteer coordinator for Bengaluru physical chapter. Highly dependable.',
    activities: [
      {
        id: 'act-01-1',
        type: 'meeting',
        title: 'Seva Review Meeting',
        content: 'Reviewed weekend kitchen seva block coordination and crowd logistics for 250 attendees.',
        createdAt: '2026-02-26 04:30 PM IST',
        author: 'Anand Kumar',
      },
    ],
  },
  {
    id: 'ps-02',
    name: 'Anjali Deshpande',
    email: 'anjali.d@example.org',
    phoneNumber: '+91 99201 84420',
    owner: 'Priya Mohan',
    lifecycleStage: 'Opportunity',
    leadStatus: 'In Progress',
    priority: 'medium',
    lastActivityDate: '2026-02-24 02:15 PM IST',
    createDate: '2026-02-02',
    company: 'Pune Spiritual Center',
    gender: 'Female',
    avatarBg: '#bfdbfe',
    notes: 'Onboarding completed for Online batch. Balance fee of ₹900 pending.',
    activities: [
      {
        id: 'act-02-1',
        type: 'call',
        title: 'Onboarding Check-in Call',
        content: 'Walked through portal access and IST evening webinar slots.',
        createdAt: '2026-02-24 02:15 PM IST',
        author: 'Priya Mohan',
      },
    ],
  },
  {
    id: 'ps-03',
    name: 'Karthik Subramanian',
    email: 'k.subramanian@example.org',
    phoneNumber: '+91 94440 71203',
    owner: 'Seva Desk',
    lifecycleStage: 'Marketing Qualified Lead',
    leadStatus: 'Open',
    priority: 'medium',
    lastActivityDate: '2026-02-25 11:00 AM IST',
    createDate: '2026-02-18',
    company: 'Chennai Youth Wing',
    gender: 'Male',
    avatarBg: '#c7d2fe',
    notes: 'Screening interview scheduled for physical seva onboarding.',
  },
  {
    id: 'ps-04',
    name: 'Meera Raghavan',
    email: 'meera.raghavan@example.org',
    phoneNumber: '+91 90031 55870',
    owner: 'Anand Kumar',
    lifecycleStage: 'Evangelist',
    leadStatus: 'Connected',
    priority: 'high',
    lastActivityDate: '2026-02-26 06:10 PM IST',
    createDate: '2026-01-08',
    company: 'Coimbatore Seva Sangha',
    gender: 'Female',
    avatarBg: '#fecaca',
    notes: 'Top performing volunteer in Bengaluru physical chapter. 94% attendance, 212 hours.',
  },
  {
    id: 'ps-05',
    name: 'Daniel Okoth',
    email: 'd.okoth@example.org',
    phoneNumber: '+254 712 448 902',
    owner: 'Priya Mohan',
    lifecycleStage: 'Lead',
    leadStatus: 'New',
    priority: 'low',
    lastActivityDate: '2026-02-24 01:20 PM EAT',
    createDate: '2026-02-24',
    company: 'Nairobi Global Outreach',
    gender: 'Male',
    avatarBg: '#a7f3d0',
  },
  {
    id: 'ps-06',
    name: 'Priya Venkatesan',
    email: 'priya.v@example.org',
    phoneNumber: '+91 98860 33112',
    owner: 'Seva Desk',
    lifecycleStage: 'Subscriber',
    leadStatus: 'Attempted to Contact',
    priority: 'medium',
    lastActivityDate: '2026-02-26 03:40 PM IST',
    createDate: '2026-02-26',
    company: 'Hyderabad Center',
    gender: 'Female',
    avatarBg: '#ddd6fe',
  },
  {
    id: 'ps-07',
    name: 'Arjun Nair',
    email: 'arjun.nair@example.org',
    phoneNumber: '+91 95627 10048',
    owner: 'Anand Kumar',
    lifecycleStage: 'Sales Qualified Lead',
    leadStatus: 'Open Deal',
    priority: 'high',
    lastActivityDate: '2026-02-22 05:00 PM IST',
    createDate: '2026-02-10',
    company: 'Kochi Seva Chapter',
    gender: 'Male',
    avatarBg: '#fed7aa',
  },
  {
    id: 'ps-08',
    name: 'Sunita Agarwal',
    email: 'sunita.a@example.org',
    phoneNumber: '+91 98110 76620',
    owner: 'Priya Mohan',
    lifecycleStage: 'Customer',
    leadStatus: 'Connected',
    priority: 'high',
    lastActivityDate: '2026-02-15 09:30 AM IST',
    createDate: '2025-10-04',
    company: 'Delhi Dharma Foundation',
    gender: 'Female',
    avatarBg: '#bbf7d0',
  },
  {
    id: 'ps-09',
    name: 'Rahul Iyer',
    email: 'rahul.iyer@example.org',
    phoneNumber: '+91 99303 41277',
    owner: 'Seva Desk',
    lifecycleStage: 'Customer',
    leadStatus: 'In Progress',
    priority: 'medium',
    lastActivityDate: '2026-02-20 04:00 PM IST',
    createDate: '2026-01-15',
    company: 'Mumbai Central Branch',
    gender: 'Male',
    avatarBg: '#e9d5ff',
  },
  {
    id: 'ps-10',
    name: 'Lakshmi Narayanan',
    email: 'lakshmi.n@example.org',
    phoneNumber: '+91 90470 28831',
    owner: 'Anand Kumar',
    lifecycleStage: 'Customer',
    leadStatus: 'Connected',
    priority: 'high',
    lastActivityDate: '2026-02-18 11:30 AM IST',
    createDate: '2025-09-28',
    company: 'Madurai Chapter',
    gender: 'Female',
    avatarBg: '#fbcfe8',
  },
  {
    id: 'ps-11',
    name: 'Joseph Mwangi',
    email: 'j.mwangi@example.org',
    phoneNumber: '+254 733 210 554',
    owner: 'Priya Mohan',
    lifecycleStage: 'Opportunity',
    leadStatus: 'In Progress',
    priority: 'medium',
    lastActivityDate: '2026-02-21 02:00 PM EAT',
    createDate: '2026-01-30',
    company: 'Nairobi Global Outreach',
    gender: 'Male',
    avatarBg: '#a5f3fc',
  },
  {
    id: 'ps-12',
    name: 'Divya Prakash',
    email: 'divya.p@example.org',
    phoneNumber: '+91 97400 65529',
    owner: 'Seva Desk',
    lifecycleStage: 'Marketing Qualified Lead',
    leadStatus: 'Open',
    priority: 'medium',
    lastActivityDate: '2026-02-23 10:15 AM IST',
    createDate: '2026-02-21',
    company: 'Bengaluru IT Seva Circle',
    gender: 'Female',
    avatarBg: '#fef08a',
  },
  {
    id: 'ps-13',
    name: 'Suresh Babu',
    email: 'suresh.babu@example.org',
    phoneNumber: '+91 89390 11447',
    owner: 'Anand Kumar',
    lifecycleStage: 'Lead',
    leadStatus: 'Bad Timing',
    priority: 'low',
    lastActivityDate: '2026-02-12 03:00 PM IST',
    createDate: '2025-12-20',
    company: 'Vijayawada Sangha',
    gender: 'Male',
    avatarBg: '#fecdd3',
  },
  {
    id: 'ps-15',
    name: 'Vikram Sinha',
    email: 'vikram.sinha@example.org',
    phoneNumber: '+91 98730 55201',
    owner: 'Priya Mohan',
    lifecycleStage: 'Other',
    leadStatus: 'Unqualified',
    priority: 'low',
    lastActivityDate: '2026-01-20 01:10 PM IST',
    createDate: '2025-11-11',
    company: 'Jaipur Heritage Club',
    gender: 'Male',
    avatarBg: '#e2e8f0',
  },
  {
    id: 'ps-16',
    name: 'Ananya Bose',
    email: 'ananya.bose@example.org',
    phoneNumber: '+91 98301 44762',
    owner: 'Priya Mohan',
    lifecycleStage: 'Lead',
    leadStatus: 'New',
    priority: 'medium',
    lastActivityDate: '2026-02-25 09:00 AM IST',
    createDate: '2026-02-23',
    company: 'Kolkata Cultural Forum',
    gender: 'Female',
    avatarBg: '#c4b5fd',
  },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'Nithyananda CRM' });
  });

  // REST API: Get Contacts list
  app.get('/api/contacts', (req, res) => {
    const search = ((req.query.search as string) || '').toLowerCase();
    const owner = (req.query.owner as string) || '';
    const leadStatus = (req.query.leadStatus as string) || '';
    const page = parseInt((req.query.page as string) || '1', 10);
    const pageSize = parseInt((req.query.pageSize as string) || '25', 10);

    let filtered = serverContacts;
    if (search) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(search) ||
          c.email.toLowerCase().includes(search) ||
          (c.company && c.company.toLowerCase().includes(search))
      );
    }
    if (owner && owner !== 'All') {
      filtered = filtered.filter((c) => (c.owner || 'No owner') === owner);
    }
    if (leadStatus && leadStatus !== 'All') {
      filtered = filtered.filter((c) => c.leadStatus === leadStatus);
    }

    const totalCount = 526895 + filtered.length;
    const start = (page - 1) * pageSize;
    const paginated = filtered.slice(start, start + pageSize);

    res.json({ contacts: paginated, totalCount });
  });

  // REST API: Get single contact by ID
  app.get('/api/contacts/:id', (req, res) => {
    const contact = serverContacts.find((c) => c.id === req.params.id);
    if (!contact) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.json(contact);
  });

  // REST API: Create contact
  app.post('/api/contacts', (req, res) => {
    const newContact: Contact = {
      ...req.body,
      id: req.body.id || `cnt-${Date.now()}`,
      createDate: req.body.createDate || new Date().toISOString().split('T')[0],
      avatarBg: req.body.avatarBg || '#00a4bd',
    };
    serverContacts.unshift(newContact);
    res.status(201).json(newContact);
  });

  // REST API: Update contact
  app.put('/api/contacts/:id', (req, res) => {
    const index = serverContacts.findIndex((c) => c.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    serverContacts[index] = { ...serverContacts[index], ...req.body };
    res.json(serverContacts[index]);
  });

  // REST API: Delete contact
  app.delete('/api/contacts/:id', (req, res) => {
    serverContacts = serverContacts.filter((c) => c.id !== req.params.id);
    res.json({ success: true });
  });

  // Gemini AI Contact Summarizer API Proxy
  app.post('/api/contacts/:id/summarize', async (req, res) => {
    try {
      const contact = req.body.contact || serverContacts.find((c) => c.id === req.params.id);
      if (!contact) {
        return res.status(404).json({ error: 'Contact not found' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          summary: `• **Executive Status**: ${contact.name} (${contact.email}) is currently categorized under the **${contact.lifecycleStage || 'Lead'}** lifecycle stage with an assigned status of **${contact.leadStatus || 'New'}**.\n• **Account Assignment**: Associated with organization **${contact.company || 'Direct Individual'}**. Account representative: **${contact.owner || 'No owner assigned'}**.\n• **Deliverability**: Status is **${contact.bounced ? 'Bounced — action required to verify email' : 'Active and verified reachable'}**.`,
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Provide a concise, executive 3-bullet CRM summary for sales decision makers regarding this contact:
Name: ${contact.name}
Email: ${contact.email}
Phone: ${contact.phoneNumber || 'N/A'}
Lifecycle Stage: ${contact.lifecycleStage || 'Lead'}
Lead Status: ${contact.leadStatus || 'New'}
Company: ${contact.company || 'N/A'}
Bounced Status: ${contact.bounced ? 'Yes' : 'No'}
Notes: ${contact.notes || 'None'}`,
      });

      res.json({ summary: response.text });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to generate AI summary';
      res.status(500).json({ error: msg });
    }
  });

  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nithyananda CRM Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
