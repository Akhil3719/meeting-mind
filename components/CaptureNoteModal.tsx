'use client';

import React, { useState } from 'react';
import { Contact } from '../lib/types';
import { PlusCircle, Sparkles, Check, X, FileText, Database } from 'lucide-react';

interface CaptureNoteModalProps {
  contacts: Contact[];
  isOpen: boolean;
  onClose: () => void;
  onSaveNote: (contactId: string, noteTitle: string, noteText: string, noteType: 'topic' | 'action_item' | 'missed_followup') => void;
}

export const CaptureNoteModal: React.FC<CaptureNoteModalProps> = ({
  contacts,
  isOpen,
  onClose,
  onSaveNote,
}) => {
  const [selectedContactId, setSelectedContactId] = useState<string>(contacts[0]?.id || 'c_jordan');
  const [noteType, setNoteType] = useState<'topic' | 'action_item' | 'missed_followup'>('action_item');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onSaveNote(selectedContactId, title, description, noteType);
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      setTitle('');
      setDescription('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-2xl border border-fluent-border bg-fluent-card shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-fluent-border bg-slate-900 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/20 border border-cyan-400/40">
              <PlusCircle className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-fluent-textPrimary">01 Capture: Import Meeting Note / Transcript</h2>
              <p className="text-[11px] text-fluent-textMuted">Feed new meeting recap into Hindsight Persistent Memory Store</p>
            </div>
          </div>
          <button onClick={onClose} className="text-fluent-textMuted hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          
          {isSaved ? (
            <div className="py-8 text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <Check className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-emerald-300">Memory Captured & Grounded!</p>
              <p className="text-xs text-fluent-textMuted">Hindsight engine automatically linked note to contact relationship store.</p>
            </div>
          ) : (
            <>
              {/* Select Contact */}
              <div className="space-y-1">
                <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Select Contact / Attendee:</label>
                <select
                  value={selectedContactId}
                  onChange={(e) => setSelectedContactId(e.target.value)}
                  className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                >
                  {contacts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — {c.company} ({c.title})
                    </option>
                  ))}
                </select>
              </div>

              {/* Note Category */}
              <div className="space-y-1">
                <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Category Type:</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setNoteType('topic')}
                    className={`py-2 px-3 rounded-lg border font-semibold text-center transition-all ${
                      noteType === 'topic' ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300' : 'border-fluent-border bg-fluent-bg text-slate-400'
                    }`}
                  >
                    Discussed Topic
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteType('action_item')}
                    className={`py-2 px-3 rounded-lg border font-semibold text-center transition-all ${
                      noteType === 'action_item' ? 'border-amber-400 bg-amber-950/40 text-amber-300' : 'border-fluent-border bg-fluent-bg text-slate-400'
                    }`}
                  >
                    Promised Action
                  </button>
                  <button
                    type="button"
                    onClick={() => setNoteType('missed_followup')}
                    className={`py-2 px-3 rounded-lg border font-semibold text-center transition-all ${
                      noteType === 'missed_followup' ? 'border-red-400 bg-red-950/40 text-red-300' : 'border-fluent-border bg-fluent-bg text-slate-400'
                    }`}
                  >
                    Overdue Follow-up
                  </button>
                </div>
              </div>

              {/* Title Input */}
              <div className="space-y-1">
                <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Title / Commitment Summary:</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Promised updated SOW delivery by Friday"
                  className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              {/* Description Input */}
              <div className="space-y-1">
                <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Full Note / Transcript Line:</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Jordan requested two-option data access resolution before expanding pilot to 400 stores."
                  className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-fluent-border">
                <span className="text-[10px] text-fluent-textMuted flex items-center space-x-1">
                  <Database className="h-3 w-3 text-cyan-400" />
                  <span>Grounds memory to source</span>
                </span>
                <button
                  type="submit"
                  className="flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-fluent-primary to-cyan-500 px-5 py-2 font-bold text-white shadow-md hover:shadow-glowCyan transition-all"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Capture Note</span>
                </button>
              </div>
            </>
          )}

        </form>

      </div>
    </div>
  );
};
