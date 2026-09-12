import React from 'react';
import { ProgramParticipant, ProgramStage } from '../../types/programs';
import { PROGRAM_STAGES } from '../../mocks/mockPrograms';
import { ArrowRight, AlertTriangle, ChevronRight } from 'lucide-react';

interface ProgramOverviewViewProps {
  participants: ProgramParticipant[];
  getParticipantStage: (p: ProgramParticipant) => ProgramStage;
  onSelectParticipant: (id: string) => void;
  onSelectStage?: (stage: string) => void;
  onSeeAllSignups?: () => void;
  getInitials: (name: string) => string;
}

export function ProgramOverviewView({
  participants,
  getParticipantStage,
  onSelectParticipant,
  onSelectStage,
  onSeeAllSignups,
  getInitials,
}: ProgramOverviewViewProps) {
  const totalSignups = participants.length;

  // New this week: days <= 7 and in early stages
  const newThisWeek = participants.filter((p) => {
    const s = getParticipantStage(p);
    return p.days <= 7 && ['Enquiry', 'Application', 'Screening'].includes(s);
  });

  const activeSeva = participants.filter((p) => getParticipantStage(p) === 'Active seva');

  // Avg attendance for participants with sessions
  const attended = participants.filter((p) => p.sess > 0);
  const avgAttendance = attended.length
    ? Math.round(attended.reduce((acc, p) => acc + p.att, 0) / attended.length)
    : 71;

  // Needs action list
  const needsActionList = participants.filter((p) => {
    const s = getParticipantStage(p);
    return (
      s === 'On hold' ||
      p.due > 0 ||
      (s === 'Screening' && p.days > 5) ||
      (s === 'Active seva' && p.att < 65)
    );
  });

  // Recent signups (sorted by days ascending, top 5)
  const recentSignups = [...participants].sort((a, b) => a.days - b.days).slice(0, 5);

  // Maximum count for stage bars
  const maxStageCount = Math.max(
    ...PROGRAM_STAGES.map((st) => participants.filter((p) => getParticipantStage(p) === st.name).length),
    1
  );

  return (
    <div className="flex-1 flex flex-col gap-3.5 overflow-y-auto pr-1">
      {/* 1. Top KPI Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {/* Total Signups */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
          <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
            Total Signups
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{totalSignups}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">across 3 seasons</div>
        </div>

        {/* New this week */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
          <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
            New This Week
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{newThisWeek.length}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">awaiting first review</div>
        </div>

        {/* Active seva */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
          <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
            Active Seva
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">{activeSeva.length}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">currently deployed</div>
        </div>

        {/* Avg attendance */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
          <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
            Avg Attendance
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#00a4bd] mt-1">{avgAttendance}%</div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">per season check-in</div>
        </div>

        {/* Needs action */}
        <div className="col-span-2 sm:col-span-1 bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
          <div className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider truncate">
            Needs Action
          </div>
          <div className="text-xl sm:text-2xl font-black text-[#ff5c35] mt-1">{needsActionList.length}</div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 truncate">blocked or drifting</div>
        </div>
      </div>

      {/* 2. Middle Row: Stage Distribution (Left) & Recent Signups (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* Stage Distribution Card */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 m-0">Stage distribution</h3>
            <p className="text-xs text-slate-400 mt-0.5 mb-3.5">Participant counts by workflow stage</p>

            <div className="space-y-2">
              {PROGRAM_STAGES.map((st) => {
                const count = participants.filter((p) => getParticipantStage(p) === st.name).length;
                const percentage = Math.round((count / maxStageCount) * 100);

                return (
                  <div
                    key={st.name}
                    onClick={() => onSelectStage && onSelectStage(st.name)}
                    className="flex items-center gap-2 sm:gap-3 py-1 cursor-pointer hover:bg-slate-50/80 px-1.5 rounded transition-colors group"
                  >
                    <span className="text-xs font-semibold text-slate-700 w-20 sm:w-24 flex-shrink-0 group-hover:text-slate-900 truncate">
                      {st.name}
                    </span>
                    <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden min-w-[60px]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(percentage, count > 0 ? 8 : 0)}%`,
                          backgroundColor: st.accent,
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-700 w-5 text-right flex-shrink-0">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Signups Card */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 m-0">Recent signups</h3>
                <p className="text-xs text-slate-400 mt-0.5 mb-0">Latest participants registered</p>
              </div>
              <button
                type="button"
                onClick={onSeeAllSignups}
                className="text-xs font-bold text-[#00a4bd] hover:text-[#008da3] flex items-center gap-1 transition-colors"
              >
                <span>See all</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {recentSignups.map((p) => {
                const stage = getParticipantStage(p);
                const stageObj = PROGRAM_STAGES.find((s) => s.name === stage);

                return (
                  <div
                    key={p.id}
                    onClick={() => onSelectParticipant(p.id)}
                    className="py-2.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/80 px-1.5 rounded transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-slate-700 flex-shrink-0"
                        style={{ backgroundColor: p.avatarBg }}
                      >
                        {getInitials(p.name)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {p.mode} · {p.city} · {p.days}d ago
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap"
                        style={{
                          backgroundColor: stageObj?.bg || '#f1f5f9',
                          color: stageObj?.fg || '#475569',
                        }}
                      >
                        {stage}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Row: Needs Attention Panel */}
      <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-4.5 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#ff5c35]" />
            <h3 className="text-sm font-bold text-slate-900 m-0">Needs Attention</h3>
            <span className="bg-orange-100 text-[#ff5c35] text-[10px] font-bold rounded-full px-2 py-0.2">
              {needsActionList.length} items
            </span>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">Action required by program mentors</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {needsActionList.map((p) => {
            const stage = getParticipantStage(p);
            let reason = 'Requires mentor review';
            if (stage === 'On hold') reason = 'On hold: pending verification';
            else if (p.due > 0) reason = `Payment due: ₹${p.due.toLocaleString('en-IN')}`;
            else if (stage === 'Screening' && p.days > 5) reason = 'Screening pending > 5 days';
            else if (stage === 'Active seva' && p.att < 65) reason = `Low attendance: ${p.att}%`;

            return (
              <div
                key={p.id}
                onClick={() => onSelectParticipant(p.id)}
                className="p-3 border border-orange-200/80 rounded-lg bg-orange-50/30 hover:bg-orange-50/70 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-700 flex-shrink-0"
                      style={{ backgroundColor: p.avatarBg }}
                    >
                      {getInitials(p.name)}
                    </div>
                    <div className="text-xs font-bold text-slate-900 truncate group-hover:text-[#00a4bd]">
                      {p.name}
                    </div>
                  </div>
                  <div className="text-[11px] text-orange-800/90 font-medium leading-tight line-clamp-2">
                    {reason}
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-orange-200/60 flex items-center justify-between text-[10px] text-slate-500 font-semibold">
                  <span>{stage}</span>
                  <span className="text-[#00a4bd] group-hover:underline">Resolve →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
