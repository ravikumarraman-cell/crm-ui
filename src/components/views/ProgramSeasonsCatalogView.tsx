import React from 'react';
import { ProgramParticipant, ProgramStage } from '../../types/programs';
import { PROGRAM_STAGES } from '../../mocks/mockPrograms';
import { Plus } from 'lucide-react';

interface SeasonDef {
  name: string;
  seasonKey: string;
  mode: string;
  lead: string;
}

const SEASONS_CONFIG: SeasonDef[] = [
  {
    name: 'Paramashiva Sena',
    seasonKey: 'Feb 2026 · Bengaluru',
    mode: 'Physical',
    lead: 'Anand Kumar',
  },
  {
    name: 'Paramashiva Sena',
    seasonKey: 'Feb 2026 · Online',
    mode: 'Physical',
    lead: 'Priya Mohan',
  },
  {
    name: 'Paramashiva Sena',
    seasonKey: 'Dec 2025 · Chennai',
    mode: 'Physical',
    lead: 'Priya Mohan',
  },
];

const STAGE_COLORS: Record<ProgramStage, string> = {
  'Enquiry': '#94a3b8',
  'Application': '#0ea5e9',
  'Screening': '#f59e0b',
  'Approved': '#10b981',
  'Onboarding': '#8b5cf6',
  'Active seva': '#22c55e',
  'Completed': '#475569',
  'On hold': '#ef4444',
  'Dropped': '#dc2626',
};

interface ProgramSeasonsCatalogViewProps {
  participants: ProgramParticipant[];
  getParticipantStage: (p: ProgramParticipant) => ProgramStage;
  onFilterSeason: (season: string) => void;
  onNewProgramClick?: () => void;
}

export function ProgramSeasonsCatalogView({
  participants,
  getParticipantStage,
  onFilterSeason,
  onNewProgramClick,
}: ProgramSeasonsCatalogViewProps) {
  return (
    <div className="flex-1 overflow-y-auto pr-1">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 items-stretch">
        {SEASONS_CONFIG.map((season) => {
          const seasonParticipants = participants.filter(
            (p) => p.season === season.seasonKey
          );
          const totalSignups = seasonParticipants.length;
          const activeCount = seasonParticipants.filter(
            (p) => getParticipantStage(p) === 'Active seva'
          ).length;
          const needsActionCount = seasonParticipants.filter((p) => {
            const stage = getParticipantStage(p);
            return (
              stage === 'On hold' ||
              p.due > 0 ||
              (stage === 'Screening' && p.days > 5) ||
              (stage === 'Active seva' && p.att < 65)
            );
          }).length;

          // Compute stage breakdown for the segmented progress bar
          const stageCounts: { stage: ProgramStage; count: number; color: string }[] = [];
          PROGRAM_STAGES.forEach((st) => {
            const count = seasonParticipants.filter(
              (p) => getParticipantStage(p) === st.name
            ).length;
            if (count > 0) {
              stageCounts.push({
                stage: st.name,
                count,
                color: STAGE_COLORS[st.name] || '#94a3b8',
              });
            }
          });

          return (
            <div
              key={season.seasonKey}
              className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-4.5 shadow-2xs flex flex-col justify-between hover:border-slate-300 transition-all group"
            >
              <div>
                {/* Header: Title, Subtitle, and Delivery Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-900 truncate m-0">
                      {season.name}
                    </h3>
                    <div className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                      {season.seasonKey}
                    </div>
                  </div>
                  <span className="bg-[#fef3c7] text-[#d97706] text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                    {season.mode}
                  </span>
                </div>

                {/* Metrics Row: SIGNUPS, ACTIVE, NEEDS ACTION */}
                <div className="grid grid-cols-3 gap-2 mt-4 items-baseline">
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900 leading-none">
                      {totalSignups}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 truncate">
                      Signups
                    </div>
                  </div>

                  <div>
                    <div className="text-xl sm:text-2xl font-black text-emerald-600 leading-none">
                      {activeCount}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 truncate">
                      Active
                    </div>
                  </div>

                  <div>
                    <div className={`text-xl sm:text-2xl font-black leading-none ${needsActionCount > 0 ? 'text-[#ff5c35]' : 'text-slate-500'}`}>
                      {needsActionCount}
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1.5 truncate">
                      Needs Action
                    </div>
                  </div>
                </div>

                {/* Segmented Progress Bar */}
                <div className="mt-3.5 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden flex">
                  {totalSignups > 0 ? (
                    stageCounts.map((sc) => {
                      const widthPercent = (sc.count / totalSignups) * 100;
                      return (
                        <div
                          key={sc.stage}
                          style={{
                            width: `${widthPercent}%`,
                            backgroundColor: sc.color,
                          }}
                          className="h-full transition-all duration-300"
                          title={`${sc.stage}: ${sc.count}`}
                        />
                      );
                    })
                  ) : (
                    <div className="w-full h-full bg-slate-200" />
                  )}
                </div>
              </div>

              {/* Footer: Lead and View roster link */}
              <div className="mt-4 pt-3 border-t border-slate-100/90 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium truncate pr-2">
                  Lead: {season.lead}
                </span>
                <button
                  type="button"
                  onClick={() => onFilterSeason(season.seasonKey)}
                  className="text-[#00a4bd] hover:text-[#008da3] font-bold flex-shrink-0 transition-colors cursor-pointer"
                >
                  View roster →
                </button>
              </div>
            </div>
          );
        })}

        {/* New Program Dashed Card */}
        <div
          onClick={onNewProgramClick}
          className="border border-dashed border-slate-300 bg-slate-50/40 hover:bg-slate-50 hover:border-slate-400 rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer min-h-[170px] group"
        >
          <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-slate-600 group-hover:border-slate-300 transition-colors shadow-2xs">
            <Plus className="w-4 h-4 stroke-[2]" />
          </div>
          <h4 className="text-xs font-bold text-slate-700 mt-2.5 mb-1 group-hover:text-slate-900 transition-colors">
            New program
          </h4>
          <p className="text-[11px] text-slate-400 max-w-[180px] leading-tight m-0">
            Define stages, custom field groups and delivery mode
          </p>
        </div>
      </div>
    </div>
  );
}
