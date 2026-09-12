import React, { useState } from 'react';
import {
  X,
  ChevronDown,
  ChevronRight,
  Edit3,
  Mail,
  Phone,
  CheckSquare,
  Calendar,
  MoreHorizontal,
  ExternalLink,
  Copy,
  AlertCircle,
  Settings,
  Sparkles,
  User,
  Check,
  Clock,
  Send,
  Building,
} from 'lucide-react';
import { Contact, LifecycleStage } from '@/types';
import { toast } from '@/lib/toast';

interface ContactPreviewCardProps {
  contact: Contact;
  onClose: () => void;
  onOpenFullRecord: (contact: Contact) => void;
  onUpdateContact?: (updates: Partial<Contact>) => void;
  onSummarizeContact?: (contact: Contact) => void;
}

export function ContactPreviewCard({
  contact,
  onClose,
  onOpenFullRecord,
  onUpdateContact,
  onSummarizeContact,
}: ContactPreviewCardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'activities'>('overview');
  const [showActionsDropdown, setShowActionsDropdown] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [isAboutExpanded, setIsAboutExpanded] = useState(true);

  // Inline editing states for phone and lead status
  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneVal, setPhoneVal] = useState(contact.phoneNumber || '');
  const [editingOwner, setEditingOwner] = useState(false);
  const [ownerVal, setOwnerVal] = useState(contact.owner || '');

  const handleCopyEmail = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(contact.email);
    setIsCopied(true);
    toast.success(`Copied "${contact.email}" to clipboard`);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSavePhone = () => {
    setEditingPhone(false);
    if (onUpdateContact && phoneVal !== contact.phoneNumber) {
      onUpdateContact({ phoneNumber: phoneVal });
      toast.success('Phone number updated');
    }
  };

  const handleSaveOwner = () => {
    setEditingOwner(false);
    if (onUpdateContact && ownerVal !== contact.owner) {
      onUpdateContact({ owner: ownerVal });
      toast.success('Contact owner updated');
    }
  };

  const handleSaveNote = () => {
    if (!noteText.trim() || !onUpdateContact) return;
    const newAct = {
      id: `act-${Date.now()}`,
      type: 'note' as const,
      title: 'Quick Note Added',
      content: noteText,
      createdAt: new Date().toLocaleString(),
      author: 'Current User',
    };
    onUpdateContact({
      activities: [newAct, ...(contact.activities || [])],
      notes: noteText,
    });
    setNoteText('');
    setIsAddingNote(false);
    toast.success('Note saved to contact');
  };

  return (
    <div
      id="contact-preview-card"
      className="contact-preview-card"
      style={{
        width: '400px',
        minWidth: '360px',
        maxWidth: '430px',
        background: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.07)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        height: '100%',
        flexShrink: 0,
      }}
    >
      {/* 1. Header Row: "Preview" Title & Dismiss "X" Button */}
      <div
        style={{
          padding: '0.85rem 1.25rem',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#ffffff',
        }}
      >
        <span style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>Preview</span>
        <button
          type="button"
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'color 0.15s ease, background-color 0.15s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#00a4bd';
            e.currentTarget.style.backgroundColor = '#f1f5f9';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#64748b';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          title="Close Preview (Expand contacts list)"
          aria-label="Close Preview"
        >
          <X size={18} />
        </button>
      </div>

      {/* 2. Sub-Header: "View record" & "Actions v" */}
      <div
        style={{
          padding: '0.75rem 1.25rem',
          borderBottom: '1px solid #f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#fafafa',
        }}
      >
        <button
          type="button"
          onClick={() => onOpenFullRecord(contact)}
          style={{
            background: 'none',
            border: 'none',
            color: '#00a4bd',
            fontWeight: 600,
            fontSize: '13px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: 0,
            transition: 'color 0.15s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
        >
          View record <ExternalLink size={13} />
        </button>

        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => setShowActionsDropdown(!showActionsDropdown)}
            style={{
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '5px',
              padding: '0.25rem 0.65rem',
              color: '#00a4bd',
              fontWeight: 600,
              fontSize: '12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            Actions <ChevronDown size={13} />
          </button>

          {showActionsDropdown && (
            <div
              className="oneness-dropdown"
              style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                width: 200,
                zIndex: 110,
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
                padding: '4px 0',
              }}
            >
              <div
                className="oneness-dropdown-item"
                style={{ padding: '8px 14px', fontSize: '13px', cursor: 'pointer', color: '#0f172a' }}
                onClick={() => {
                  setShowActionsDropdown(false);
                  onOpenFullRecord(contact);
                }}
              >
                View full record
              </div>
              {onSummarizeContact && (
                <div
                  className="oneness-dropdown-item"
                  style={{
                    padding: '8px 14px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    color: '#00a4bd',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                  onClick={() => {
                    setShowActionsDropdown(false);
                    onSummarizeContact(contact);
                  }}
                >
                  <Sparkles size={13} /> Summarize with AI
                </div>
              )}
              <div
                className="oneness-dropdown-item"
                style={{ padding: '8px 14px', fontSize: '13px', cursor: 'pointer', color: '#0f172a' }}
                onClick={() => {
                  setShowActionsDropdown(false);
                  handleCopyEmail();
                }}
              >
                Copy email address
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Scrollable Card Body */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        {/* Micro-tabs Switcher: Overview vs Activities */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid #e2e8f0',
            gap: '1rem',
            paddingBottom: '0.35rem',
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'overview' ? '2px solid #00a4bd' : '2px solid transparent',
              color: activeTab === 'overview' ? '#00a4bd' : '#64748b',
              fontWeight: activeTab === 'overview' ? 700 : 500,
              fontSize: '12px',
              padding: '4px 2px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('activities')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'activities' ? '2px solid #00a4bd' : '2px solid transparent',
              color: activeTab === 'activities' ? '#00a4bd' : '#64748b',
              fontWeight: activeTab === 'activities' ? 700 : 500,
              fontSize: '12px',
              padding: '4px 2px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              transition: 'all 0.15s ease',
            }}
          >
            Activities & Notes
            {(contact.activities?.length || 0) > 0 && (
              <span
                style={{
                  background: '#f1f5f9',
                  color: '#475569',
                  borderRadius: 10,
                  fontSize: 10,
                  padding: '1px 5px',
                  fontWeight: 600,
                }}
              >
                {contact.activities?.length}
              </span>
            )}
          </button>
        </div>

        {/* Notice Box: "Contact has bounced." matching Screenshot */}
        <div
          style={{
            background: '#f0fdfa',
            border: '1px solid #99f6e4',
            borderRadius: '6px',
            padding: '0.65rem 0.85rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.65rem',
            fontSize: '12px',
            color: '#0f766e',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={15} style={{ color: '#00a4bd', flexShrink: 0 }} />
            <span>{contact.statusBanner || 'Contact has bounced.'}</span>
          </div>
          {onSummarizeContact && (
            <button
              type="button"
              onClick={() => onSummarizeContact(contact)}
              style={{
                background: '#ffffff',
                border: '1px solid #99f6e4',
                borderRadius: 4,
                color: '#0f766e',
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 6px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 3,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
              title="Generate 2-sentence AI Briefing"
            >
              <Sparkles size={11} style={{ color: '#00a4bd' }} /> Briefing
            </button>
          )}
        </div>

        {/* Profile Card Header: Avatar, Name, Email, Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: contact.avatarBg || '#e0f2fe',
                color: '#0284c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {contact.avatarBg ? contact.name.charAt(0).toUpperCase() : <User size={22} />}
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <h3
                  onClick={() => onOpenFullRecord(contact)}
                  style={{
                    margin: 0,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: '#0f172a',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                  title="Open Full Record"
                >
                  {contact.name}
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenFullRecord(contact)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#00a4bd',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  title="View full record"
                >
                  <ExternalLink size={14} />
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                <span
                  style={{
                    fontSize: '12px',
                    color: '#475569',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {contact.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: isCopied ? '#16a34a' : '#94a3b8',
                    cursor: 'pointer',
                    padding: 2,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  title={isCopied ? 'Copied!' : 'Copy email'}
                >
                  {isCopied ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Circular Action Buttons Row: Note, Email, Call, Task, Meeting, More */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '0.4rem',
              marginTop: '0.25rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid #f1f5f9',
            }}
          >
            {[
              { id: 'note', label: 'Note', icon: Edit3, action: () => setIsAddingNote(!isAddingNote) },
              { id: 'email', label: 'Email', icon: Mail, action: () => window.open(`mailto:${contact.email}`) },
              { id: 'call', label: 'Call', icon: Phone, action: () => toast.info(`Calling ${contact.name}...`) },
              { id: 'task', label: 'Task', icon: CheckSquare, action: () => toast.success('Created task for contact.') },
              { id: 'meeting', label: 'Meeting', icon: Calendar, action: () => toast.success('Scheduled meeting.') },
              { id: 'more', label: 'More', icon: MoreHorizontal, action: () => setShowActionsDropdown(true) },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={act.action}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    background: 'none',
                    border: 'none',
                    color: '#475569',
                    fontSize: 11,
                    cursor: 'pointer',
                    padding: '2px 4px',
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: '1px solid #cbd5e1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#f8fafc',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#00a4bd';
                      e.currentTarget.style.background = '#e0f2fe';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.background = '#f8fafc';
                    }}
                  >
                    <Icon size={16} style={{ color: '#00a4bd' }} />
                  </div>
                  <span>{act.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Note Inline Composer */}
          {isAddingNote && (
            <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: 6, border: '1px solid #e2e8f0' }}>
              <textarea
                placeholder="Write a quick note about this contact..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                style={{
                  width: '100%',
                  height: 60,
                  border: '1px solid #cbd5e1',
                  borderRadius: 4,
                  padding: 8,
                  fontSize: 12,
                  resize: 'none',
                  outline: 'none',
                  background: '#ffffff',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 6 }}>
                <button
                  type="button"
                  className="oneness-btn-secondary"
                  onClick={() => setIsAddingNote(false)}
                  style={{ fontSize: 11, padding: '3px 8px' }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="oneness-btn-teal"
                  onClick={handleSaveNote}
                  style={{ fontSize: 11, padding: '3px 10px' }}
                >
                  Save Note
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tab 2: Activities & History */}
        {activeTab === 'activities' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingTop: '0.25rem' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Logged Activity & Notes
            </div>
            {contact.activities && contact.activities.length > 0 ? (
              contact.activities.map((act) => (
                <div
                  key={act.id}
                  style={{
                    padding: '0.75rem 0.85rem',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: 6,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: '12px', color: '#0f172a' }}>{act.title}</span>
                    <span style={{ fontSize: '10px', color: '#94a3b8' }}>{act.createdAt}</span>
                  </div>
                  {act.content && (
                    <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.4 }}>{act.content}</div>
                  )}
                  {act.author && (
                    <div style={{ fontSize: '10px', color: '#64748b' }}>Logged by {act.author}</div>
                  )}
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#94a3b8', fontSize: '12px' }}>
                <Clock size={22} style={{ margin: '0 auto 6px', color: '#cbd5e1' }} />
                No logged activities yet. Click "Note" above to record one.
              </div>
            )}
          </div>
        ) : (
          /* 4. Collapsible Section: "About this contact" */
          <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.85rem',
              }}
            >
              <button
                type="button"
                onClick={() => setIsAboutExpanded(!isAboutExpanded)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#0f172a',
                  cursor: 'pointer',
                }}
              >
                {isAboutExpanded ? (
                  <ChevronDown size={15} style={{ color: '#00a4bd' }} />
                ) : (
                  <ChevronRight size={15} style={{ color: '#00a4bd' }} />
                )}
                About this contact
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setShowActionsDropdown(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#00a4bd',
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  Actions <ChevronDown size={12} />
                </button>
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: 0 }}
                  title="Property Settings"
                >
                  <Settings size={14} />
                </button>
              </div>
            </div>

            {isAboutExpanded && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', fontSize: '12px' }}>
                <div>
                  <label style={{ color: '#64748b', display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                    Email
                  </label>
                  <div style={{ color: '#0f172a', fontWeight: 500 }}>{contact.email}</div>
                </div>

                {/* Inline Editable Phone */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                    <label style={{ color: '#64748b', fontSize: 11, fontWeight: 600 }}>
                      Phone Number
                    </label>
                    {!editingPhone && (
                      <button
                        type="button"
                        onClick={() => {
                          setPhoneVal(contact.phoneNumber || '');
                          setEditingPhone(true);
                        }}
                        style={{ background: 'none', border: 'none', color: '#00a4bd', fontSize: 10, cursor: 'pointer', padding: 0 }}
                      >
                        Edit
                      </button>
                    )}
                  </div>
                  {editingPhone ? (
                    <div style={{ display: 'flex', gap: 4 }}>
                      <input
                        type="text"
                        value={phoneVal}
                        onChange={(e) => setPhoneVal(e.target.value)}
                        placeholder="Enter phone number"
                        style={{
                          flex: 1,
                          border: '1px solid #00a4bd',
                          borderRadius: 4,
                          padding: '3px 6px',
                          fontSize: 12,
                          outline: 'none',
                        }}
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSavePhone();
                          if (e.key === 'Escape') setEditingPhone(false);
                        }}
                      />
                      <button
                        type="button"
                        className="oneness-btn-teal"
                        onClick={handleSavePhone}
                        style={{ padding: '2px 8px', fontSize: 11 }}
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div style={{ color: contact.phoneNumber ? '#0f172a' : '#94a3b8' }}>
                      {contact.phoneNumber || '--'}
                    </div>
                  )}
                </div>

                {/* Inline Editable Contact Owner */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                    <label style={{ color: '#64748b', fontSize: 11, fontWeight: 600 }}>
                      Contact owner
                    </label>
                    {!editingOwner && (
                      <button
                        type="button"
                        onClick={() => {
                          setOwnerVal(contact.owner || '');
                          setEditingOwner(true);
                        }}
                        style={{ background: 'none', border: 'none', color: '#00a4bd', fontSize: 10, cursor: 'pointer', padding: 0 }}
                      >
                        Edit
                      </button>
                    )}
                  </div>
                  {editingOwner ? (
                    <div style={{ display: 'flex', gap: 4 }}>
                      <select
                        value={ownerVal}
                        onChange={(e) => setOwnerVal(e.target.value)}
                        style={{
                          flex: 1,
                          border: '1px solid #00a4bd',
                          borderRadius: 4,
                          padding: '3px 6px',
                          fontSize: 12,
                          outline: 'none',
                          background: '#ffffff',
                        }}
                      >
                        <option value="Brian Halligan">Brian Halligan</option>
                        <option value="Dharmesh Shah">Dharmesh Shah</option>
                        <option value="Yamini Rangan">Yamini Rangan</option>
                        <option value="Sarah Jenkins">Sarah Jenkins</option>
                        <option value="Alex Morgan">Alex Morgan</option>
                      </select>
                      <button
                        type="button"
                        className="oneness-btn-teal"
                        onClick={handleSaveOwner}
                        style={{ padding: '2px 8px', fontSize: 11 }}
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div style={{ color: '#0f172a', fontWeight: 500 }}>{contact.owner || 'No owner'}</div>
                  )}
                </div>

                <div>
                  <label style={{ color: '#64748b', display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                    Last Contacted
                  </label>
                  <div style={{ color: '#0f172a' }}>{contact.lastActivityDate || '2026-08-29 5:58 AM EDT'}</div>
                </div>

                <div>
                  <label style={{ color: '#64748b', display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                    Lifecycle Stage
                  </label>
                  <select
                    value={contact.lifecycleStage || ''}
                    onChange={(e) =>
                      onUpdateContact && onUpdateContact({ lifecycleStage: e.target.value as LifecycleStage })
                    }
                    style={{
                      width: '100%',
                      border: '1px solid #cbd5e1',
                      borderRadius: 4,
                      padding: '5px 8px',
                      fontSize: 12,
                      marginTop: 2,
                      background: '#ffffff',
                      color: contact.lifecycleStage ? '#0f172a' : '#64748b',
                      outline: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="">Select a stage</option>
                    {[
                      'Subscriber',
                      'Lead',
                      'Marketing Qualified Lead',
                      'Sales Qualified Lead',
                      'Opportunity',
                      'Customer',
                      'Evangelist',
                    ].map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ color: '#64748b', display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                    Lead Status
                  </label>
                  <select
                    value={contact.leadStatus || ''}
                    onChange={(e) =>
                      onUpdateContact && onUpdateContact({ leadStatus: e.target.value as any })
                    }
                    style={{
                      width: '100%',
                      border: '1px solid #cbd5e1',
                      borderRadius: 4,
                      padding: '5px 8px',
                      fontSize: 12,
                      marginTop: 2,
                      background: '#ffffff',
                      color: contact.leadStatus ? '#0f172a' : '#64748b',
                      outline: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <option value="">Select status</option>
                    {[
                      'New',
                      'Open',
                      'In Progress',
                      'Open Deal',
                      'Unqualified',
                      'Attempted to Contact',
                      'Connected',
                      'Bad Timing',
                    ].map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                {contact.company && (
                  <div>
                    <label style={{ color: '#64748b', display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                      Associated Company
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#00a4bd', fontWeight: 600 }}>
                      <Building size={13} /> {contact.company}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactPreviewCard;
