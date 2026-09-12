import React, { useState } from 'react';
import { X, Plus, Check, SlidersHorizontal } from 'lucide-react';
import { toast } from '../../lib/toast';

interface ProgramConfigurationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProgramConfigurationPanel({
  isOpen,
  onClose,
}: ProgramConfigurationPanelProps) {
  const [stages, setStages] = useState<
    { name: string; bg: string; fg: string; border?: string }[]
  >([
    { name: 'Enquiry', bg: '#f1f5f9', fg: '#475569', border: '#e2e8f0' },
    { name: 'Application', bg: '#e0f2fe', fg: '#0284c7' },
    { name: 'Screening', bg: '#fef3c7', fg: '#d97706' },
    { name: 'Approved', bg: '#d1fae5', fg: '#059669' },
    { name: 'Onboarding', bg: '#ede9fe', fg: '#7c3aed' },
    { name: 'Active seva', bg: '#dcfce7', fg: '#16a34a' },
    { name: 'Completed', bg: '#f1f5f9', fg: '#475569' },
    { name: 'On hold', bg: '#fee2e2', fg: '#dc2626' },
    { name: 'Dropped', bg: '#fee2e2', fg: '#dc2626' },
  ]);

  const [fieldGroups, setFieldGroups] = useState([
    { name: 'Seva profile', count: 4 },
    { name: 'Eligibility & verification', count: 4 },
    { name: 'Deployment', count: 4 },
  ]);

  const [isAddingStage, setIsAddingStage] = useState(false);
  const [newStageName, setNewStageName] = useState('');
  const [isAddingFieldGroup, setIsAddingFieldGroup] = useState(false);
  const [newFieldGroupName, setNewFieldGroupName] = useState('');

  if (!isOpen) return null;

  const handleAddStage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStageName.trim()) return;
    setStages((prev) => [
      ...prev,
      { name: newStageName.trim(), bg: '#e0f2fe', fg: '#0284c7' },
    ]);
    toast.success(`Stage "${newStageName.trim()}" added to lifecycle`);
    setNewStageName('');
    setIsAddingStage(false);
  };

  const handleAddFieldGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFieldGroupName.trim()) return;
    setFieldGroups((prev) => [
      ...prev,
      { name: newFieldGroupName.trim(), count: 1 },
    ]);
    toast.success(`Field group "${newFieldGroupName.trim()}" added`);
    setNewFieldGroupName('');
    setIsAddingFieldGroup(false);
  };

  return (
    <div className="bg-white border-b border-slate-200/90 p-4 sm:p-5 shadow-xs animate-fade-in flex-shrink-0">
      {/* Header with Title, Description, and Close Button */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-slate-900 m-0">
            Program configuration
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 mb-0">
            Stages and field groups are defined per program. Changes apply to Paramashiva Sena only.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close configuration"
          className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 3-Column Configuration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch">
        {/* Column 1: LIFECYCLE STAGES */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
              Lifecycle stages
            </div>
            <div className="flex flex-wrap gap-1.5 items-center">
              {stages.map((st) => (
                <span
                  key={st.name}
                  style={{
                    backgroundColor: st.bg,
                    color: st.fg,
                    borderColor: st.border || 'transparent',
                  }}
                  className="text-xs font-semibold px-2.5 py-1 rounded-full border border-transparent whitespace-nowrap"
                >
                  {st.name}
                </span>
              ))}

              {isAddingStage ? (
                <form onSubmit={handleAddStage} className="flex items-center gap-1 mt-1">
                  <input
                    type="text"
                    autoFocus
                    value={newStageName}
                    onChange={(e) => setNewStageName(e.target.value)}
                    placeholder="Stage name"
                    className="px-2 py-0.5 text-xs border border-[#00a4bd] rounded-full outline-none w-28 bg-white"
                  />
                  <button
                    type="submit"
                    className="p-1 bg-[#00a4bd] text-white rounded-full hover:bg-[#008da3] transition-colors"
                  >
                    <Check className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddingStage(false)}
                    className="p-1 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAddingStage(true)}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 border border-dashed border-slate-300 hover:border-slate-400 bg-white px-2.5 py-1 rounded-full transition-colors cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add stage</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Column 2: CUSTOM FIELD GROUPS */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
              Custom field groups
            </div>
            <div className="space-y-1.5">
              {fieldGroups.map((fg) => (
                <div
                  key={fg.name}
                  className="bg-slate-50/70 border border-slate-200/70 rounded-lg px-3 py-2 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-slate-800">{fg.name}</span>
                  <span className="text-slate-400 text-[11px] font-medium">
                    {fg.count} fields
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2.5">
            {isAddingFieldGroup ? (
              <form onSubmit={handleAddFieldGroup} className="flex items-center gap-1.5">
                <input
                  type="text"
                  autoFocus
                  value={newFieldGroupName}
                  onChange={(e) => setNewFieldGroupName(e.target.value)}
                  placeholder="Group name"
                  className="flex-1 px-2.5 py-1.5 text-xs border border-[#00a4bd] rounded-lg outline-none bg-white"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 bg-[#00a4bd] text-white text-xs font-bold rounded-lg hover:bg-[#008da3] transition-colors"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingFieldGroup(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setIsAddingFieldGroup(true)}
                className="w-full py-1.5 border border-dashed border-sky-300 bg-sky-50/30 hover:bg-sky-50/70 text-[#00a4bd] text-xs font-semibold rounded-lg transition-colors cursor-pointer text-center block"
              >
                + Add field group
              </button>
            )}
          </div>
        </div>

        {/* Column 3: DELIVERY & ATTENDANCE */}
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
              Delivery & attendance
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-0.5">
                <span className="text-slate-500 font-medium">Mode</span>
                <span className="text-slate-900 font-bold">Physical + Online</span>
              </div>
              <div className="flex items-center justify-between py-0.5">
                <span className="text-slate-500 font-medium">Attendance</span>
                <span className="text-slate-900 font-bold">Per season check-in</span>
              </div>
              <div className="flex items-center justify-between py-0.5">
                <span className="text-slate-500 font-medium">Seasons in cycle</span>
                <span className="text-slate-900 font-bold">24</span>
              </div>
              <div className="flex items-center justify-between py-0.5">
                <span className="text-slate-500 font-medium">Linked object</span>
                <span className="text-slate-900 font-bold">Contacts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
