import React, { useState } from 'react';
import { X, User, Mail, Phone, MapPin, Calendar, Award } from 'lucide-react';
import { ProgramParticipant, ProgramStage, ProgramMode } from '../../types/programs';
import { PROGRAM_STAGES, PROGRAM_SEASONS } from '../../mocks/mockPrograms';

interface AddParticipantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddParticipant: (data: Omit<ProgramParticipant, 'id'>) => Promise<void> | void;
}

export function AddParticipantModal({
  isOpen,
  onClose,
  onAddParticipant,
}: AddParticipantModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [mode, setMode] = useState<ProgramMode>('Physical');
  const [season, setSeason] = useState(PROGRAM_SEASONS[0]);
  const [stage, setStage] = useState<ProgramStage>('Enquiry');
  const [owner, setOwner] = useState('Nithya Prema');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      const colors = ['#fde68a', '#fed7aa', '#fecdd3', '#e9d5ff', '#c7d2fe', '#bae6fd', '#a7f3d0'];
      const randomBg = colors[Math.floor(Math.random() * colors.length)];

      await onAddParticipant({
        name: name.trim(),
        email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@example.org`,
        phone: phone.trim() || '+91 98400 12345',
        city: city.trim() || (mode === 'Online' ? 'Global' : 'Bengaluru'),
        mode,
        season,
        stage,
        signupDate: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        days: 1,
        att: 100,
        sess: 0,
        seva: 0,
        due: 0,
        paid: 1500,
        owner,
        avatarBg: randomBg,
      });

      // Reset
      setName('');
      setEmail('');
      setPhone('');
      setCity('');
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div>
            <h3 className="text-base font-bold text-slate-900 m-0">Add New Participant</h3>
            <p className="text-xs text-slate-500 mt-0.5 mb-0">Register a participant to Paramashiva Sena</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Krishnan"
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:border-[#00a4bd] focus:ring-1 focus:ring-[#00a4bd] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.org"
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:border-[#00a4bd] focus:ring-1 focus:ring-[#00a4bd] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98400 12345"
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:border-[#00a4bd] focus:ring-1 focus:ring-[#00a4bd] outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Participation Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as ProgramMode)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 bg-white focus:border-[#00a4bd] outline-none cursor-pointer"
              >
                <option value="Physical">Physical (On site)</option>
                <option value="Online">Online (Virtual)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">City / Location</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bengaluru, Coimbatore"
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:border-[#00a4bd] focus:ring-1 focus:ring-[#00a4bd] outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Season / Cohort</label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 bg-white focus:border-[#00a4bd] outline-none cursor-pointer"
              >
                {PROGRAM_SEASONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Initial Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as ProgramStage)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 bg-white focus:border-[#00a4bd] outline-none cursor-pointer"
              >
                {PROGRAM_STAGES.map((st) => (
                  <option key={st.name} value={st.name}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Assigned Mentor / Lead</label>
            <input
              type="text"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="e.g. Nithya Prema"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-900 focus:border-[#00a4bd] outline-none"
            />
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold rounded-lg text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name.trim()}
              className="px-5 py-2 bg-[#ff5c35] hover:bg-[#ff451a] disabled:opacity-50 text-white font-bold rounded-lg text-xs shadow-xs transition-colors"
            >
              {isSubmitting ? 'Registering...' : 'Register Participant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
