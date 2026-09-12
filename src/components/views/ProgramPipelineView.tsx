import React from 'react';
import { ProgramParticipant, ProgramStage } from '../../types/programs';
import { PROGRAM_STAGES } from '../../mocks/mockPrograms';

export const PIPELINE_COLUMNS: { name: ProgramStage; accent: string; badgeBg: string; badgeFg: string }[] = [
  { name: 'Enquiry', accent: '#94a3b8', badgeBg: '#f1f5f9', badgeFg: '#475569' },
  { name: 'Application', accent: '#0ea5e9', badgeBg: '#e0f2fe', badgeFg: '#0284c7' },
  { name: 'Screening', accent: '#f59e0b', badgeBg: '#fef3c7', badgeFg: '#d97706' },
  { name: 'Approved', accent: '#10b981', badgeBg: '#d1fae5', badgeFg: '#059669' },
  { name: 'Onboarding', accent: '#8b5cf6', badgeBg: '#ede9fe', badgeFg: '#7c3aed' },
  { name: 'Active seva', accent: '#22c55e', badgeBg: '#dcfce7', badgeFg: '#16a34a' },
];

interface ProgramPipelineViewProps {
  participants: ProgramParticipant[];
  selectedParticipantId: string | null;
  getParticipantStage: (p: ProgramParticipant) => ProgramStage;
  onSelectParticipant: (id: string) => void;
  getInitials: (name: string) => string;
}

export function ProgramPipelineView({
  participants,
  selectedParticipantId,
  getParticipantStage,
  onSelectParticipant,
  getInitials,
}: ProgramPipelineViewProps) {
  return (
    <div className="flex-1 flex gap-3 overflow-x-auto pb-2 items-stretch scrollbar-thin">
      {PIPELINE_COLUMNS.map((col) => {
        const colParticipants = participants.filter(
          (p) => getParticipantStage(p) === col.name
        );

        return (
          <div
            key={col.name}
            className="w-[190px] sm:w-[210px] lg:w-[220px] xl:w-[240px] flex-shrink-0 flex flex-col bg-white border border-slate-200/90 rounded-xl shadow-2xs overflow-hidden"
          >
            {/* Column Header with colored top border accent */}
            <div
              className="p-3 border-b border-slate-100 flex items-center justify-between"
              style={{ borderTop: `3px solid ${col.accent}` }}
            >
              <span className="text-xs font-bold text-slate-800 tracking-tight">
                {col.name}
              </span>
              <span
                className="text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center"
                style={{ backgroundColor: col.badgeBg, color: col.badgeFg }}
              >
                {colParticipants.length}
              </span>
            </div>

            {/* Column Cards Container */}
            <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-2 bg-slate-50/50">
              {colParticipants.map((p) => {
                const isSelected = selectedParticipantId === p.id;
                const isOnline = p.mode === 'Online';
                const dotColor = isOnline ? '#0ea5e9' : '#f59e0b';
                const locationText = isOnline ? 'Online' : p.city;

                return (
                  <div
                    key={p.id}
                    onClick={() => onSelectParticipant(p.id)}
                    className={`bg-white rounded-lg p-2.5 border transition-all cursor-pointer shadow-2xs hover:shadow-xs group ${
                      isSelected
                        ? 'border-[#00a4bd] ring-1 ring-[#00a4bd]/40'
                        : 'border-slate-200/90 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] text-slate-700 flex-shrink-0"
                        style={{ backgroundColor: p.avatarBg }}
                      >
                        {getInitials(p.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 truncate group-hover:text-[#00a4bd] transition-colors">
                          {p.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100/80 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium truncate pr-1">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: dotColor }}
                        />
                        <span className="truncate">{locationText}</span>
                      </span>
                      <span className="text-slate-400 font-medium flex-shrink-0">
                        {p.days}d
                      </span>
                    </div>
                  </div>
                );
              })}

              {colParticipants.length === 0 && (
                <div className="h-20 flex items-center justify-center text-[11px] text-slate-400 italic">
                  No signups
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
