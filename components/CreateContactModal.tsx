'use client';

import React, { useState } from 'react';
import { Contact, MeetingStyle } from '../lib/types';
import { UserPlus, Sparkles, X, Check, Building2, Mail, MapPin, Sliders } from 'lucide-react';

interface CreateContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddContact: (newContact: Contact) => void;
}

export const CreateContactModal: React.FC<CreateContactModalProps> = ({
  isOpen,
  onClose,
  onAddContact,
}) => {
  const [name, setName] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [preferredStyle, setPreferredStyle] = useState<MeetingStyle>('Direct');
  const [bio, setBio] = useState<string>('');
  const [crmValue, setCrmValue] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim()) return;

    const createdContact: Contact = {
      id: `c_custom_${Date.now()}`,
      name,
      title: title || 'Executive Leader',
      company,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@${company.toLowerCase().replace(/\s+/g, '')}.com`,
      location: location || 'San Francisco, CA',
      relationshipScore: 85,
      preferredStyle,
      bio: bio || `Executive leader at ${company} focusing on strategic partnerships and innovation.`,
      totalMeetingsCount: 1,
      lastInteractionDate: new Date().toISOString().split('T')[0],
      crmOpportunityValue: crmValue ? `$${crmValue}` : '$500,000 Contract',
      keyNotes: [
        `Preferred Communication Tone: ${preferredStyle}`,
        `New contact added to Hindsight Memory Store`,
      ],
    };

    onAddContact(createdContact);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setName('');
      setTitle('');
      setCompany('');
      setEmail('');
      setLocation('');
      setBio('');
      setCrmValue('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-2xl border border-fluent-border bg-fluent-card shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-fluent-border bg-slate-900 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/20 border border-purple-400/40">
              <UserPlus className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-fluent-textPrimary">Create New Contact Profile</h2>
              <p className="text-[11px] text-fluent-textMuted">Add persona to MeetingMind Hindsight Persistent Memory</p>
            </div>
          </div>
          <button onClick={onClose} className="text-fluent-textMuted hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {isSuccess ? (
            <div className="py-8 text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <Check className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-emerald-300">Contact Created & Saved!</p>
              <p className="text-xs text-fluent-textMuted">Contact profile is now live across Dashboard and Briefing Engine.</p>
            </div>
          ) : (
            <>
              {/* Full Name & Title */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Full Name *:</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rachel Vance"
                    className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Title / Role:</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Chief Product Officer"
                    className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Company & Email */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Company Name *:</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex Tech Solutions"
                    className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Work Email:</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rachel@apextech.com"
                    className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Preferred Communication Style Tone */}
              <div className="space-y-1">
                <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Preferred Briefing Tone:</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['Direct', 'Conversational', 'Technical', 'Executive'] as MeetingStyle[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setPreferredStyle(st)}
                      className={`py-2 px-2 rounded-lg border text-[11px] font-semibold text-center transition-all ${
                        preferredStyle === st ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300' : 'border-fluent-border bg-fluent-bg text-slate-400'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* CRM Opportunity Value & Location */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">CRM Opportunity Value ($):</label>
                  <input
                    type="text"
                    value={crmValue}
                    onChange={(e) => setCrmValue(e.target.value)}
                    placeholder="e.g. 1,200,000"
                    className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Location:</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. New York, NY"
                    className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Bio Summary */}
              <div className="space-y-1">
                <label className="font-bold text-fluent-textPrimary uppercase text-[10px]">Persona Bio / Executive Summary:</label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Key background notes, priorities, and meeting preferences..."
                  className="w-full rounded-lg border border-fluent-border bg-fluent-bg px-3 py-2 text-xs text-fluent-textPrimary focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {/* Footer Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-fluent-border">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-fluent-border px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 px-5 py-2 font-bold text-white shadow-md hover:shadow-glowCyan transition-all"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Create Contact</span>
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
