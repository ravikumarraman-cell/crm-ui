import React, { useState } from 'react';
import { ProgramParticipant, ProgramStage, ProgramDetailData } from '../../types/programs';
import { PROGRAM_STAGES } from '../../mocks/mockPrograms';
import { X, ExternalLink, FileText, Check } from 'lucide-react';

interface ParticipantDetailDrawerProps {
  participant: ProgramParticipant;
  stage: ProgramStage;
  detailData: ProgramDetailData;
  onClose: () => void;
  onStageChange: (newStage: ProgramStage) => void;
  onSelectContactRecord?: (contactId: string) => void;
}

type DetailTab =
  | 'overview'
  | 'timeline'
  | 'attendance'
  | 'notes'
  | 'docs'
  | 'payments'
  | 'assessments'
  | 'tasks'
  | 'comms';

export function ParticipantDetailDrawer({
  participant,
  stage,
  detailData,
  onClose,
  onStageChange,
  onSelectContactRecord,
}: ParticipantDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [doneTasks, setDoneTasks] = useState<Record<string, boolean>>({});

  const detail = detailData;

  return (
    <>
      {/* Responsive Mobile Dimmed Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden backdrop-blur-xs transition-opacity cursor-pointer"
        aria-hidden="true"
      />

      {/* Drawer Container: High Elevation Slide-Over on Mobile (<lg), Docked Grid Column on Desktop (lg+) */}
      <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] max-w-full lg:static lg:z-auto lg:w-[380px] xl:w-[410px] flex-shrink-0 flex flex-col bg-white border-l lg:border border-slate-200/90 lg:rounded-xl shadow-2xl lg:shadow-2xs overflow-hidden animate-fade-in h-full">
        {/* Drawer Header */}
      <div className="p-4 border-b border-slate-200 flex-shrink-0">
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-slate-700"
            style={{ backgroundColor: detail.avatarBg }}
          >
            {detail.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-base font-bold text-slate-900 truncate">
              {detail.name}
            </div>
            <div className="text-xs text-slate-500 truncate">
              {detail.email} · {detail.city}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Stage Picker and Tags */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <select
            value={stage}
            onChange={(e) => onStageChange(e.target.value as ProgramStage)}
            className="rounded-full px-2.5 py-1 text-xs font-bold border cursor-pointer font-sans"
            style={{
              backgroundColor: detail.stageBg,
              color: detail.stageFg,
              borderColor: detail.stageFg,
            }}
          >
            {PROGRAM_STAGES.map((st) => (
              <option key={st.name} value={st.name}>
                {st.name}
              </option>
            ))}
          </select>
          <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1 inline-flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: detail.modeDot }}
            />
            {detail.mode}
          </span>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1 truncate max-w-[170px]">
            {detail.season}
          </span>
        </div>

        {/* Mini 3-Block Metrics */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="bg-slate-50 border border-slate-100 rounded-lg p-2 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Attendance</div>
            <div
              className="text-base font-extrabold"
              style={{ color: detail.attColor }}
            >
              {detail.attLabel}
            </div>
            <div className="text-[10px] text-slate-400">{detail.seasonsLabel}</div>
          </div>
          <div className="bg-slate-50 border border-slate-100 rounded-lg p-2 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Seva hours</div>
            <div className="text-base font-extrabold text-slate-900">{detail.sevaHours}</div>
            <div className="text-[10px] text-slate-400">this cycle</div>
          </div>
          <div className="bg-slate-50 border border-slate-100 rounded-lg p-2 text-center">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Days in stage</div>
            <div className="text-base font-extrabold text-slate-900">{detail.daysInStage}</div>
            <div className="text-[10px] text-slate-400">since {detail.stageSince}</div>
          </div>
        </div>
      </div>

      {/* Detail Drawer Tabs Navigation */}
      <div className="flex-shrink-0 border-b border-slate-200 px-2 overflow-x-auto scrollbar-none flex gap-1 bg-white">
        {(
          [
            { id: 'overview', label: 'Overview' },
            { id: 'timeline', label: 'Timeline' },
            { id: 'attendance', label: 'Attendance' },
            { id: 'notes', label: 'Notes' },
            { id: 'docs', label: 'Documents' },
            { id: 'payments', label: 'Payments' },
            { id: 'assessments', label: 'Assessments' },
            { id: 'tasks', label: 'Tasks' },
            { id: 'comms', label: 'Comms' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-2.5 py-2 text-xs whitespace-nowrap font-medium border-b-2 transition-colors ${
              activeTab === t.id
                ? 'border-[#00a4bd] text-slate-900 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Drawer Tab Viewports */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-3.5">
            {/* Linked Contact */}
            <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
              <div className="flex items-center justify-between p-2.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-wider">
                <span>Linked contact</span>
                {onSelectContactRecord && (
                  <button
                    type="button"
                    onClick={() => onSelectContactRecord(detail.id)}
                    className="text-[#00a4bd] hover:underline normal-case font-semibold text-xs flex items-center gap-1"
                  >
                    Open in Contacts
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="p-3 space-y-2 text-xs">
                {detail.contactFields.map((cf, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="w-28 text-slate-400 flex-shrink-0">{cf.label}</span>
                    <span className="text-slate-800 font-medium break-all">{cf.value}</span>
                  </div>
                ))}
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="font-semibold text-slate-500">Also in:</span>
                  {detail.otherPrograms.map((op, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-bold text-sky-700 bg-sky-100 rounded-full px-2 py-0.5"
                    >
                      {op.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Program Field Groups */}
            {detail.fieldGroups.map((grp, gidx) => (
              <div key={gidx} className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                <div className="flex items-center justify-between p-2.5 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <span>{grp.name}</span>
                  <span className="text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 rounded-full px-2 py-0.5">
                    Program field group
                  </span>
                </div>
                <div className="p-3 space-y-2 text-xs">
                  {grp.fields.map((fld, fidx) => (
                    <div key={fidx} className="flex gap-2">
                      <span className="w-28 text-slate-400 flex-shrink-0">{fld.label}</span>
                      <span className="text-slate-800 font-medium">{fld.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. TIMELINE TAB */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider m-0">
              Activity &amp; State Changes
            </h4>
            <div className="relative pl-5 border-l-2 border-slate-200 space-y-4 my-2">
              {detail.timeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <span
                    className="absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white"
                    style={{ backgroundColor: item.dot }}
                  />
                  <div className="text-xs font-bold text-slate-900">{item.title}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{item.detail}</div>
                  <div className="text-[10px] text-slate-400 mt-1">
                    {item.date} · by {item.actor}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. ATTENDANCE TAB */}
        {activeTab === 'attendance' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-4 gap-2 text-center">
              {detail.attendanceStats.map((st, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-100 rounded-lg p-2">
                  <div className="text-[10px] font-bold text-slate-400">{st.label}</div>
                  <div className="text-sm font-extrabold" style={{ color: st.color }}>
                    {st.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="border border-slate-200 rounded-lg overflow-hidden bg-white divide-y divide-slate-100">
              {detail.attendance.map((att, idx) => (
                <div key={idx} className="p-2.5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">{att.title}</div>
                    <div className="text-[11px] text-slate-400">
                      {att.date} · {att.duration} · {att.mode}
                    </div>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: att.bg, color: att.fg }}
                  >
                    {att.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. NOTES TAB */}
        {activeTab === 'notes' && (
          <div className="space-y-3">
            <div className="space-y-2.5">
              {detail.notes.map((note, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs">
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1 font-semibold">
                    <span>{note.author}</span>
                    <span>{note.date}</span>
                  </div>
                  <p className="text-slate-700 m-0 leading-relaxed">{note.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. DOCUMENTS TAB */}
        {activeTab === 'docs' && (
          <div className="space-y-2.5">
            {detail.documents.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 border border-slate-200 rounded-lg bg-white text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 truncate">{doc.name}</div>
                    <div className="text-[11px] text-slate-400">{doc.meta}</div>
                  </div>
                </div>
                <span
                  className="text-[10px] font-bold rounded-full px-2 py-0.5 whitespace-nowrap ml-2"
                  style={{ backgroundColor: doc.bg, color: doc.fg }}
                >
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* 6. PAYMENTS TAB */}
        {activeTab === 'payments' && (
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Paid Total</span>
                <span className="font-extrabold text-sm text-emerald-700">{detail.paidTotal}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[11px]">Pending Due</span>
                <span
                  className="font-extrabold text-sm"
                  style={{ color: detail.dueColor }}
                >
                  {detail.dueTotal}
                </span>
              </div>
            </div>
            <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 bg-white">
              {detail.payments.map((pay, idx) => (
                <div key={idx} className="p-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">{pay.item}</div>
                    <div className="text-[11px] text-slate-400">
                      {pay.date} · {pay.method}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-slate-800">{pay.amount}</div>
                    <span
                      className="text-[9px] font-bold px-1.5 py-0.2 rounded-full"
                      style={{ backgroundColor: pay.bg, color: pay.fg }}
                    >
                      {pay.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. ASSESSMENTS TAB */}
        {activeTab === 'assessments' && (
          <div className="space-y-3">
            {detail.assessments.map((ass, idx) => (
              <div key={idx} className="p-3 border border-slate-200 rounded-lg bg-white space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-900">
                  <span>{ass.name}</span>
                  <span style={{ color: ass.color }}>{ass.score}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: ass.width, backgroundColor: ass.color }}
                  />
                </div>
                <div className="text-[10px] text-slate-400 flex justify-between">
                  <span>Evaluator: {ass.reviewer}</span>
                  <span>{ass.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 8. TASKS TAB */}
        {activeTab === 'tasks' && (
          <div className="space-y-2">
            {detail.tasks.map((task) => {
              const isDone = !!doneTasks[task.id];
              return (
                <div
                  key={task.id}
                  onClick={() =>
                    setDoneTasks((prev) => ({ ...prev, [task.id]: !prev[task.id] }))
                  }
                  className="flex items-center gap-2.5 p-2.5 border border-slate-200 rounded-lg bg-white cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      isDone ? 'bg-[#00a4bd] border-[#00a4bd] text-white' : 'border-slate-300'
                    }`}
                  >
                    {isDone && <Check className="w-3 h-3" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs font-medium truncate ${
                        isDone ? 'line-through text-slate-400' : 'text-slate-900'
                      }`}
                    >
                      {task.title}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Due {task.due} · {task.owner}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 9. COMMS TAB */}
        {activeTab === 'comms' && (
          <div className="space-y-2.5">
            {detail.comms.map((c, idx) => (
              <div key={idx} className="p-3 border border-slate-200 rounded-lg bg-white space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className="text-[10px] font-bold rounded-full px-2 py-0.5"
                    style={{ backgroundColor: c.bg, color: c.fg }}
                  >
                    {c.channel}
                  </span>
                  <span className="text-[11px] text-slate-400">{c.date}</span>
                </div>
                <div className="text-xs font-bold text-slate-900">{c.subject}</div>
                <div className="text-xs text-slate-600 leading-normal">{c.preview}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </>
  );
}
