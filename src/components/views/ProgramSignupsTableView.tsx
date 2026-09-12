import React, { useState } from 'react';
import { Search, ChevronDown, Check } from 'lucide-react';
import { ProgramParticipant, ProgramStage, ProgramMode } from '../../types/programs';
import { PROGRAM_STAGES, PROGRAM_SEASONS } from '../../mocks/mockPrograms';

interface ProgramSignupsTableViewProps {
  participants: ProgramParticipant[];
  selectedParticipantId: string | null;
  getParticipantStage: (p: ProgramParticipant) => ProgramStage;
  onSelectParticipant: (id: string) => void;
  onStageChange: (id: string, stage: ProgramStage) => void;
  getInitials: (name: string) => string;
  initialSeasonFilter?: string;
  initialStageFilter?: string;
}

export function ProgramSignupsTableView({
  participants,
  selectedParticipantId,
  getParticipantStage,
  onSelectParticipant,
  onStageChange,
  getInitials,
  initialSeasonFilter = 'All',
  initialStageFilter = 'All',
}: ProgramSignupsTableViewProps) {
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState<'All' | ProgramMode>('All');
  const [seasonFilter, setSeasonFilter] = useState<string>(initialSeasonFilter);
  const [quickFilter, setQuickFilter] = useState<'All' | 'New' | 'Active' | 'Needs action' | 'Completed'>('All');
  const [stageFilter, setStageFilter] = useState<string>(initialStageFilter);

  const getStageMeta = (name: ProgramStage) => {
    return PROGRAM_STAGES.find((s) => s.name === name) || PROGRAM_STAGES[0];
  };

  const getAttColor = (val: number) => {
    if (val >= 80) return '#22c55e';
    if (val >= 55) return '#f59e0b';
    if (val > 0) return '#ef4444';
    return '#cbd5e1';
  };

  const isNewParticipant = (p: ProgramParticipant) => {
    const s = getParticipantStage(p);
    return p.days <= 7 && ['Enquiry', 'Application', 'Screening'].includes(s);
  };

  const needsAction = (p: ProgramParticipant) => {
    const s = getParticipantStage(p);
    return (
      s === 'On hold' ||
      p.due > 0 ||
      (s === 'Screening' && p.days > 5) ||
      (s === 'Active seva' && p.att < 65)
    );
  };

  const filteredParticipants = participants.filter((p) => {
    const s = getParticipantStage(p);
    if (modeFilter !== 'All' && p.mode !== modeFilter) return false;
    if (seasonFilter !== 'All' && p.season !== seasonFilter) return false;
    if (stageFilter !== 'All' && s !== stageFilter) return false;
    if (quickFilter === 'New' && !isNewParticipant(p)) return false;
    if (quickFilter === 'Active' && s !== 'Active seva') return false;
    if (quickFilter === 'Needs action' && !needsAction(p)) return false;
    if (quickFilter === 'Completed' && s !== 'Completed') return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      if (!(p.name + ' ' + p.email + ' ' + p.season + ' ' + p.city).toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="flex-1 min-w-0 flex flex-col bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden">
      {/* Filters Header */}
      <div className="p-3.5 border-b border-slate-200 flex flex-col gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2 border border-slate-300 rounded-md px-2.5 py-1.5 bg-white flex-1 min-w-[200px] max-w-sm">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search name, email, season..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border-none outline-none w-full text-xs text-slate-900 bg-transparent font-sans"
            />
          </div>
          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value as any)}
            className="border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-700 bg-white cursor-pointer font-sans"
          >
            <option value="All">All modes</option>
            <option value="Physical">Physical</option>
            <option value="Online">Online</option>
          </select>
          <select
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value)}
            className="border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-700 bg-white cursor-pointer font-sans"
          >
            <option value="All">All seasons</option>
            {PROGRAM_SEASONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <div className="ml-auto text-xs text-slate-500 whitespace-nowrap font-medium">
            {filteredParticipants.length} of {participants.length} signups
          </div>
        </div>

        {/* Quick Filter Chips & Stage Filters */}
        <div className="flex items-center gap-1.5 flex-wrap overflow-x-auto pb-0.5">
          {(['All', 'New', 'Active', 'Needs action', 'Completed'] as const).map((q) => {
            const isQActive = quickFilter === q;
            const label =
              q === 'All'
                ? 'All signups'
                : q === 'New'
                ? 'New this week'
                : q === 'Active'
                ? 'Active seva'
                : q;
            return (
              <button
                key={q}
                type="button"
                onClick={() => setQuickFilter(q)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold border transition-colors ${
                  isQActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {label}
              </button>
            );
          })}

          <div className="w-px h-4 bg-slate-200 mx-1" />

          {/* Stage pills */}
          <button
            type="button"
            onClick={() => setStageFilter('All')}
            className={`text-xs px-2 py-0.5 rounded-md ${
              stageFilter === 'All' ? 'font-bold text-[#00a4bd] bg-teal-50' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            All stages
          </button>
          {PROGRAM_STAGES.map((st) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setStageFilter(st.name)}
              className={`text-xs px-2 py-0.5 rounded-md transition-colors ${
                stageFilter === st.name
                  ? 'font-bold bg-slate-100 text-slate-900'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>
      </div>

      {/* Table Data Viewport */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/80 sticky top-0 z-10 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="py-2.5 px-3">Participant</th>
              <th className="py-2.5 px-3">Stage</th>
              <th className="py-2.5 px-3">Season &amp; Mode</th>
              <th className="py-2.5 px-3">Attendance</th>
              <th className="py-2.5 px-3">Seva Hrs</th>
              <th className="py-2.5 px-3">Status / Dues</th>
              <th className="py-2.5 px-3 text-right">Mentor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredParticipants.map((p) => {
              const s = getParticipantStage(p);
              const meta = getStageMeta(s);
              const isSelected = selectedParticipantId === p.id;

              return (
                <tr
                  key={p.id}
                  onClick={() => onSelectParticipant(p.id)}
                  className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${
                    isSelected ? 'bg-teal-50/40' : ''
                  }`}
                >
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] text-slate-700 flex-shrink-0"
                        style={{ backgroundColor: p.avatarBg }}
                      >
                        {getInitials(p.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">{p.name}</div>
                        <div className="text-[11px] text-slate-400 truncate">{p.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    <span
                      className="text-[10px] font-bold rounded-full px-2 py-0.5 inline-block"
                      style={{ backgroundColor: meta.bg, color: meta.fg }}
                    >
                      {s}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="text-slate-800 font-medium truncate">{p.season}</div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: p.mode === 'Online' ? '#0ea5e9' : '#f59e0b' }}
                      />
                      {p.mode} · {p.city}
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    {p.sess > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${p.att}%`,
                              backgroundColor: getAttColor(p.att),
                            }}
                          />
                        </div>
                        <span className="font-bold text-slate-700">{p.att}%</span>
                      </div>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-slate-700">
                    {p.seva > 0 ? `${p.seva} hrs` : '—'}
                  </td>
                  <td className="py-2.5 px-3">
                    {p.due > 0 ? (
                      <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 rounded px-1.5 py-0.5">
                        Due ₹{p.due.toLocaleString('en-IN')}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">All paid</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right text-slate-500 font-medium">
                    {p.owner}
                  </td>
                </tr>
              );
            })}

            {filteredParticipants.length === 0 && (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  No signups match the selected filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
