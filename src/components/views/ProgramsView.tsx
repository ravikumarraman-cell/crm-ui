import React, { useState } from 'react';
import {
  Users,
  Plus,
  Settings,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';
import {
  ProgramParticipant,
  ProgramStage,
  ProgramTab,
} from '../../types/programs';
import { ProgramOverviewView } from './ProgramOverviewView';
import { ProgramPipelineView, PIPELINE_COLUMNS } from './ProgramPipelineView';
import { ProgramSignupsTableView } from './ProgramSignupsTableView';
import { ProgramSeasonsCatalogView } from './ProgramSeasonsCatalogView';
import { ProgramConfigurationPanel } from './ProgramConfigurationPanel';
import { ParticipantDetailDrawer } from './ParticipantDetailDrawer';
import { AddParticipantModal } from './AddParticipantModal';
import {
  getInitials,
  buildParticipantDetailData,
} from '../../utils/programsHelper';
import {
  useProgramParticipantsQuery,
  useUpdateParticipantStageMutation,
  useCreateParticipantMutation,
} from '../../hooks/usePrograms';
import { toast } from '../../lib/toast';

interface ProgramsViewProps {
  onSelectContactRecord?: (contactId: string) => void;
}

export function ProgramsView({ onSelectContactRecord }: ProgramsViewProps) {
  const [activeTab, setActiveTab] = useState<ProgramTab>('pipeline');
  const [selectedSeasonFilter, setSelectedSeasonFilter] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string | null>('ps-14'); // Default to Kavitha Rao (ps-14)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(true);

  // Real React Query Data fetching with API fallback
  const {
    data: participantsData,
    isLoading,
    refetch,
    isRefetching,
  } = useProgramParticipantsQuery('paramashiva-sena');

  const updateStageMutation = useUpdateParticipantStageMutation();
  const createParticipantMutation = useCreateParticipantMutation();

  const participants: ProgramParticipant[] = participantsData?.participants || [];

  const getParticipantStage = (p: ProgramParticipant): ProgramStage => {
    return p.stage;
  };

  const handleStageChange = async (id: string, newStage: ProgramStage) => {
    try {
      await updateStageMutation.mutateAsync({ participantId: id, newStage });
      toast.success(`Participant stage updated to ${newStage}`);
    } catch {
      toast.error('Failed to update participant stage');
    }
  };

  const handleAddParticipant = async (data: Omit<ProgramParticipant, 'id'>) => {
    try {
      const created = await createParticipantMutation.mutateAsync(data);
      toast.success(`Participant "${created.name}" registered successfully`);
      setSelectedId(created.id);
    } catch {
      toast.error('Failed to register participant');
    }
  };

  const handleNavigateToSeasonRoster = (seasonKey: string) => {
    setSelectedSeasonFilter(seasonKey);
    setActiveTab('signups');
  };

  // Selected participant & computed detail data
  const selectedParticipant = selectedId
    ? participants.find((p) => p.id === selectedId) || null
    : null;
  const selectedStage = selectedParticipant
    ? getParticipantStage(selectedParticipant)
    : 'Enquiry';
  const detailData = selectedParticipant
    ? buildParticipantDetailData(selectedParticipant, selectedStage)
    : null;

  // Counts
  const totalCount = participants.length;
  // Pipeline counts only board stages (Enquiry, Application, Screening, Approved, Onboarding, Active seva)
  const pipelineCount = participants.filter((p) => {
    const s = getParticipantStage(p);
    return PIPELINE_COLUMNS.some((c) => c.name === s);
  }).length;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8fafc] overflow-hidden">
      {/* Top Header & Breadcrumbs */}
      <div className="p-3.5 sm:p-4 lg:px-6 lg:py-3.5 border-b border-slate-200/90 bg-white flex flex-col gap-3 flex-shrink-0">
        <div className="flex items-center justify-between flex-wrap gap-2.5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-0.5">
              <span>PROGRAMS</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="text-[#00a4bd] font-bold truncate">PARAMASHIVA SENA</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                Paramashiva Sena
              </h1>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap">
                Physical + Online
              </span>
              <span className="bg-slate-100 text-slate-600 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap">
                {totalCount} signups
              </span>
              <span className="bg-slate-100 text-slate-600 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap">
                3 seasons
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <button
              type="button"
              onClick={() => refetch()}
              title="Refresh Data"
              className="p-2 rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefetching ? 'animate-spin text-[#00a4bd]' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setIsConfigOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all shadow-2xs cursor-pointer ${
                isConfigOpen
                  ? 'border-[#00a4bd] bg-teal-50/50 text-[#00a4bd]'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Settings className={`w-3.5 h-3.5 ${isConfigOpen ? 'text-[#00a4bd]' : 'text-slate-500'}`} />
              <span>Configure program</span>
            </button>
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#ff6b4a] hover:bg-[#fa5a36] text-white text-xs font-bold transition-colors shadow-2xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Add signup</span>
            </button>
          </div>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-4 -mb-3.5 pt-1 overflow-x-auto scrollbar-none border-b border-transparent">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-1 text-xs font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#00a4bd] text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Overview</span>
            <span className="text-[10px] text-slate-400 font-normal">—</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('signups')}
            className={`pb-2.5 px-1 text-xs font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'signups'
                ? 'border-[#00a4bd] text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Signups</span>
            <span className={`text-[10px] rounded-full px-1.5 py-0.2 ${activeTab === 'signups' ? 'bg-teal-50 text-teal-700 font-bold' : 'bg-slate-100 text-slate-600'}`}>
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pipeline')}
            className={`pb-2.5 px-1 text-xs font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'pipeline'
                ? 'border-[#00a4bd] text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Pipeline</span>
            <span
              className={`text-[10px] rounded-full px-1.5 py-0.2 ${
                activeTab === 'pipeline'
                  ? 'bg-teal-50 text-teal-700 font-bold'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {pipelineCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('seasons')}
            className={`pb-2.5 px-1 text-xs font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'seasons'
                ? 'border-[#00a4bd] text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Seasons</span>
            <span className={`text-[10px] rounded-full px-1.5 py-0.2 ${activeTab === 'seasons' ? 'bg-teal-50 text-teal-700 font-bold' : 'bg-slate-100 text-slate-600'}`}>
              3
            </span>
          </button>
        </div>
      </div>

      {/* Program Configuration Panel (Toggleable Header) */}
      <ProgramConfigurationPanel
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
      />

      {/* Main View Area (Responsive Flex Layout with Drawer Sheet) */}
      <div className="flex-1 min-h-0 p-3 sm:p-4 lg:p-5 flex gap-4 overflow-hidden relative">
        {isLoading && participants.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-slate-400">
              <RefreshCw className="w-6 h-6 animate-spin text-[#00a4bd]" />
              <span className="text-xs font-medium">Loading participants...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Render Tab Contents */}
            {activeTab === 'overview' && (
              <ProgramOverviewView
                participants={participants}
                getParticipantStage={getParticipantStage}
                onSelectParticipant={(id) => setSelectedId(id)}
                onSelectStage={() => setActiveTab('signups')}
                onSeeAllSignups={() => setActiveTab('signups')}
                getInitials={getInitials}
              />
            )}

            {activeTab === 'pipeline' && (
              <ProgramPipelineView
                participants={participants}
                selectedParticipantId={selectedId}
                getParticipantStage={getParticipantStage}
                onSelectParticipant={(id) => setSelectedId(id)}
                getInitials={getInitials}
              />
            )}

            {activeTab === 'signups' && (
              <ProgramSignupsTableView
                participants={participants}
                selectedParticipantId={selectedId}
                getParticipantStage={getParticipantStage}
                onSelectParticipant={(id) => setSelectedId(id)}
                onStageChange={handleStageChange}
                getInitials={getInitials}
                initialSeasonFilter={selectedSeasonFilter}
              />
            )}

            {activeTab === 'seasons' && (
              <ProgramSeasonsCatalogView
                participants={participants}
                getParticipantStage={getParticipantStage}
                onFilterSeason={handleNavigateToSeasonRoster}
                onNewProgramClick={() => setIsAddModalOpen(true)}
              />
            )}

            {/* Master Detail Drawer: Responsive overlay on mobile/tablet, docked grid column on desktop */}
            {selectedParticipant && detailData && (
              <ParticipantDetailDrawer
                participant={selectedParticipant}
                stage={selectedStage}
                detailData={detailData}
                onClose={() => setSelectedId(null)}
                onStageChange={(newStage) =>
                  handleStageChange(selectedParticipant.id, newStage)
                }
                onSelectContactRecord={onSelectContactRecord}
              />
            )}
          </>
        )}
      </div>

      {/* Add Participant Modal */}
      <AddParticipantModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddParticipant={handleAddParticipant}
      />
    </div>
  );
}
