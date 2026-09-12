import { ProgramParticipant, ProgramStage, ProgramDetailData } from '../types/programs';
import { PROGRAM_STAGES } from '../mocks/mockPrograms';
import { INITIAL_CONTACTS } from '../mocks/mockContacts';

export function getStageMeta(name: ProgramStage) {
  return PROGRAM_STAGES.find((s) => s.name === name) || PROGRAM_STAGES[0];
}

export function getInitials(name: string): string {
  const parts = name.split(' ');
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

export function getAttendanceColor(val: number): string {
  if (val >= 80) return '#22c55e';
  if (val >= 55) return '#f59e0b';
  if (val > 0) return '#ef4444';
  return '#cbd5e1';
}

export function buildParticipantDetailData(
  p: ProgramParticipant,
  currentStage: ProgramStage
): ProgramDetailData {
  const s = currentStage;
  const meta = getStageMeta(s);
  const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
  const sessTotal = 24;

  const fieldGroups = [
    {
      name: 'Seva profile',
      fields: [
        {
          label: 'Preferred seva',
          value:
            p.mode === 'Online'
              ? 'Digital outreach, translation'
              : 'Kitchen seva, crowd coordination',
        },
        {
          label: 'Skills',
          value:
            p.id === 'ps-04'
              ? 'Event coordination, Tamil / English translation, first aid'
              : 'Coordination, documentation',
        },
        {
          label: 'Languages',
          value:
            p.city === 'Nairobi'
              ? 'English, Swahili'
              : 'English, Hindi, Tamil',
        },
        {
          label: 'Weekly availability',
          value:
            p.mode === 'Online'
              ? '10 hrs (evenings IST)'
              : '3 days on site',
        },
      ],
    },
    {
      name: 'Eligibility & verification',
      fields: [
        {
          label: 'ID verified',
          value: ['Enquiry', 'Application'].includes(s)
            ? 'Pending'
            : 'Verified · Aadhaar',
        },
        {
          label: 'Background check',
          value: ['Enquiry', 'Application', 'Screening'].includes(s)
            ? 'Not started'
            : 'Cleared',
        },
        {
          label: 'Health declaration',
          value: s === 'Enquiry' ? '—' : 'Submitted',
        },
        {
          label: 'Emergency contact',
          value:
            p.id === 'ps-04'
              ? 'S. Raghavan · +91 90031 55871'
              : 'On file',
        },
      ],
    },
    {
      name: 'Deployment',
      fields: [
        {
          label: 'Chapter',
          value: p.season.split('· ')[1] || '—',
        },
        {
          label: 'Reporting mentor',
          value: p.owner,
        },
        {
          label: 'Deployment start',
          value: ['Enquiry', 'Application', 'Screening'].includes(s)
            ? 'Not scheduled'
            : p.signupDate,
        },
        {
          label: 'Uniform size',
          value: p.mode === 'Online' ? 'N/A' : 'M',
        },
      ],
    },
  ];

  const timeline = [
    {
      title: 'Moved to ' + s,
      detail: 'Stage advanced by ' + p.owner + '.',
      date: p.days + ' days ago',
      actor: p.owner,
      dot: meta.accent,
      halo: meta.bg,
    },
    {
      title: 'Attendance recorded',
      detail:
        p.sess > 0
          ? `${p.sess} of ${sessTotal} seasons checked in.`
          : 'No seasons yet in this cycle.',
      date: p.sess > 0 ? '3 days ago' : '—',
      actor: 'Seva Desk',
      dot: '#00a4bd',
      halo: '#ccfbf1',
    },
    {
      title: 'Documents reviewed',
      detail: ['Enquiry', 'Application'].includes(s)
        ? 'Awaiting ID proof upload.'
        : 'ID proof and health declaration verified.',
      date: '2 weeks ago',
      actor: 'Priya Mohan',
      dot: '#8b5cf6',
      halo: '#ede9fe',
    },
    {
      title: 'Registration submitted',
      detail: `${p.mode} participation, ${p.season}.`,
      date: p.signupDate,
      actor: p.name,
      dot: '#94a3b8',
      halo: '#f1f5f9',
    },
  ];

  const seasonTitles = [
    'Morning sadhana',
    'Seva coordination briefing',
    'Field deployment',
    'Weekly review circle',
    'Scripture study',
    'Kitchen seva block',
  ];

  const attendance = [];
  for (let i = 0; i < 6; i++) {
    const present = p.sess > 0 && (i + p.att) % 5 !== 0;
    const late = p.sess > 0 && (i + p.att) % 7 === 0;
    const status =
      p.sess === 0 ? 'Upcoming' : late ? 'Late' : present ? 'Present' : 'Absent';
    const map = {
      Present: ['#dcfce7', '#15803d', '#22c55e'],
      Late: ['#fef3c7', '#b45309', '#f59e0b'],
      Absent: ['#fee2e2', '#b91c1c', '#ef4444'],
      Upcoming: ['#f1f5f9', '#64748b', '#cbd5e1'],
    };
    attendance.push({
      title: seasonTitles[i],
      date: `${2 + i * 3} Feb 2026`,
      mode: p.mode,
      duration: i % 2 === 0 ? '90 min' : '2 hrs',
      status: status as any,
      bg: map[status][0],
      fg: map[status][1],
      dot: map[status][2],
    });
  }

  return {
    id: p.id,
    name: p.name,
    email: p.email,
    city: p.city,
    mode: p.mode,
    season: p.season,
    initials: getInitials(p.name),
    avatarBg: p.avatarBg,
    stage: s,
    stageBg: meta.bg,
    stageFg: meta.fg,
    modeDot: p.mode === 'Online' ? '#0ea5e9' : '#f59e0b',
    attLabel: p.sess > 0 ? `${p.att}%` : '—',
    attColor: getAttendanceColor(p.att),
    seasonsLabel: `${p.sess} of ${sessTotal} seasons`,
    sevaHours: `${p.seva} h`,
    daysInStage: p.days,
    stageSince: p.signupDate,
    contactFields: [
      { label: 'Contact record', value: `${p.name} · CRM-${p.id.toUpperCase()}` },
      { label: 'Email', value: p.email },
      { label: 'Phone', value: p.phone },
      { label: 'Location', value: p.city },
      {
        label: 'Lifecycle stage',
        value:
          INITIAL_CONTACTS.find((c) => c.id === p.id)?.lifecycleStage ||
          (['Completed', 'Active seva'].includes(s) ? 'Customer' : 'Lead'),
      },
    ],
    otherPrograms:
      p.mode === 'Online'
        ? [{ name: 'Volunteer Seva' }]
        : [{ name: 'Volunteer Seva' }, { name: 'Kailasavasi' }],
    fieldGroups,
    timeline,
    attendanceStats: [
      { label: 'Present', value: p.sess, color: '#15803d' },
      {
        label: 'Absent',
        value:
          p.sess > 0
            ? Math.max(0, Math.round((p.sess * (100 - p.att)) / 100))
            : 0,
        color: '#b91c1c',
      },
      {
        label: 'Rate',
        value: p.sess > 0 ? `${p.att}%` : '—',
        color: getAttendanceColor(p.att),
      },
      { label: 'Streak', value: p.sess > 4 ? '6' : '0', color: '#0f172a' },
    ],
    attendance,
    notes: [
      {
        author: p.owner,
        date: `${p.days} days ago`,
        text:
          s === 'On hold'
            ? 'Participation paused at the participant’s request due to a family commitment. Agreed to revisit at the start of next cycle.'
            : 'Consistent and dependable on site. Comfortable taking coordination responsibility for a small team next cycle.',
      },
      {
        author: 'Seva Desk',
        date: '3 weeks ago',
        text: `Orientation call completed. ${
          p.mode === 'Online'
            ? 'Timezone confirmed as IST evenings.'
            : 'Travel and accommodation confirmed for the chapter.'
        }`,
      },
    ],
    documents: [
      {
        name: 'Government ID.pdf',
        meta: `Uploaded ${p.signupDate} · 1.2 MB`,
        status: ['Enquiry', 'Application'].includes(s) ? 'Pending' : 'Verified',
        bg: ['Enquiry', 'Application'].includes(s) ? '#fef3c7' : '#dcfce7',
        fg: ['Enquiry', 'Application'].includes(s) ? '#b45309' : '#15803d',
      },
      {
        name: 'Health declaration.pdf',
        meta: `Uploaded ${p.signupDate} · 340 KB`,
        status: s === 'Enquiry' ? 'Missing' : 'Verified',
        bg: s === 'Enquiry' ? '#fee2e2' : '#dcfce7',
        fg: s === 'Enquiry' ? '#b91c1c' : '#15803d',
      },
      {
        name: 'Seva agreement (signed).pdf',
        meta: 'Signed digitally · 210 KB',
        status: ['Enquiry', 'Application', 'Screening'].includes(s)
          ? 'Pending'
          : 'Verified',
        bg:
          ['Enquiry', 'Application', 'Screening'].includes(s)
            ? '#fef3c7'
            : '#dcfce7',
        fg:
          ['Enquiry', 'Application', 'Screening'].includes(s)
            ? '#b45309'
            : '#15803d',
      },
    ],
    paidTotal: inr(p.paid),
    dueTotal: inr(p.due),
    dueColor: p.due > 0 ? '#b91c1c' : '#15803d',
    payments: [
      {
        item: 'Registration contribution',
        date: p.signupDate,
        method: 'UPI',
        amount: inr(1500),
        status: p.paid >= 1500 ? 'Paid' : 'Due',
        bg: p.paid >= 1500 ? '#dcfce7' : '#fee2e2',
        fg: p.paid >= 1500 ? '#15803d' : '#b91c1c',
      },
      {
        item: 'Kit & uniform',
        date: p.paid >= 2100 ? '02 Feb 2026' : 'Not raised',
        method: 'Card',
        amount: inr(600),
        status: p.paid >= 2100 ? 'Paid' : 'Due',
        bg: p.paid >= 2100 ? '#dcfce7' : '#fee2e2',
        fg: p.paid >= 2100 ? '#15803d' : '#b91c1c',
      },
      {
        item: 'Accommodation (7 days)',
        date: p.paid >= 4200 ? '09 Feb 2026' : 'Not raised',
        method: 'Bank transfer',
        amount: inr(3000),
        status: p.paid >= 4200 ? 'Paid' : p.due > 0 ? 'Due' : 'Waived',
        bg: p.paid >= 4200 ? '#dcfce7' : p.due > 0 ? '#fee2e2' : '#f1f5f9',
        fg: p.paid >= 4200 ? '#15803d' : p.due > 0 ? '#b91c1c' : '#64748b',
      },
    ],
    assessments: [
      {
        name: 'Orientation quiz',
        score: p.sess > 0 ? '18 / 20' : 'Not taken',
        width: p.sess > 0 ? '90%' : '0%',
        color: '#22c55e',
        date: p.signupDate,
        reviewer: 'Seva Desk',
      },
      {
        name: 'Mentor evaluation · cycle 1',
        score:
          p.att >= 80 ? '4.6 / 5' : p.att > 0 ? '3.4 / 5' : 'Pending',
        width: p.att >= 80 ? '92%' : p.att > 0 ? '68%' : '0%',
        color: p.att >= 80 ? '#00a4bd' : '#f59e0b',
        date: '14 Feb 2026',
        reviewer: p.owner,
      },
      {
        name: 'Self-reflection submission',
        score: p.sess > 4 ? 'Submitted' : 'Pending',
        width: p.sess > 4 ? '100%' : '0%',
        color: '#8b5cf6',
        date: p.sess > 4 ? '20 Feb 2026' : '—',
        reviewer: '—',
      },
    ],
    tasks: [
      {
        id: p.id + '-t1',
        title:
          p.due > 0
            ? 'Follow up on outstanding contribution'
            : 'Confirm next cycle availability',
        due: '02 Mar 2026',
        owner: p.owner,
      },
      {
        id: p.id + '-t2',
        title: 'Schedule mentor check-in call',
        due: '05 Mar 2026',
        owner: 'Seva Desk',
      },
      {
        id: p.id + '-t3',
        title: 'Verify uploaded documents',
        due: '28 Feb 2026',
        owner: 'Priya Mohan',
      },
    ],
    comms: [
      {
        channel: 'Email',
        subject: 'Your Paramashiva Sena schedule',
        date: '3 days ago',
        preview:
          'Season plan for the coming fortnight, with check-in links for online blocks.',
        bg: '#e0f2fe',
        fg: '#0369a1',
      },
      {
        channel: 'WhatsApp',
        subject: 'Chapter coordination group',
        date: '5 days ago',
        preview: `Added to the ${
          p.season.split('· ')[1] || 'chapter'
        } coordination group.`,
        bg: '#dcfce7',
        fg: '#15803d',
      },
      {
        channel: 'Call',
        subject: 'Onboarding call · 14 min',
        date: p.signupDate,
        preview:
          'Walked through seva expectations, attendance policy and reporting mentor.',
        bg: '#ffedd5',
        fg: '#9a3412',
      },
    ],
  };
}
