'use client';

import React, { useState } from 'react';
import { Contact, InteractionItem } from '../lib/types';
import { MOCK_HISTORICAL_TIMELINE } from '../lib/mockData';
import { User, MessageSquare, CheckSquare, AlertTriangle, Calendar, Building2, Mail, Phone, Globe, MapPin, Sparkles, ArrowLeft, CheckCircle2, Clock, Plus, Tag } from 'lucide-react';

interface ContactContextEngineProps {
  contact: Contact;
  onBack?: () => void;
  onGenerateBriefForContact?: (contactId: string) => void;
}

export const ContactContextEngine: React.FC<ContactContextEngineProps> = ({
  contact,
  onBack,
  onGenerateBriefForContact,
}) => {
  const [activeTab, setActiveTab] = useState<'topics' | 'actions' | 'missed'>('topics');
  const [timelineData, setTimelineData] = useState<InteractionItem[]>(
    MOCK_HISTORICAL_TIMELINE[contact.id] || []
  );

  const topics = timelineData.filter((i) => i.type === 'topic');
  const actionItems = timelineData.filter((i) => i.type === 'action_item');
  const missedFollowups = timelineData.filter((i) => i.type === 'missed_followup');

  const toggleActionComplete = (itemId: string) => {
    setTimelineData((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            status: item.status === 'completed' ? 'pending' : 'completed',
          };
        }
        return item;
      })
    );
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Back Button if provided */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-xs font-semibold text-fluent-textSecondary hover:text-fluent-accentCyan transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Command Center</span>
        </button>
      )}

      {/* Contact Hero Header Card */}
      <div className="relative overflow-hidden rounded-2xl border border-fluent-border bg-fluent-card p-6 sm:p-8 shadow-fluent">
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          
          {/* Avatar & Contact Info */}
          <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5">
            <div className="relative">
              <img
                src={contact.avatar}
                alt={contact.name}
                className="h-24 w-24 rounded-2xl object-cover border-2 border-fluent-primary shadow-lg"
              />
              <span className="absolute -bottom-2 -right-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-md">
                Active
              </span>
            </div>

            <div className="space-y-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-fluent-textPrimary">{contact.name}</h1>
                  <span className="rounded-full bg-fluent-primary/20 border border-fluent-primary/40 px-2.5 py-0.5 text-xs font-semibold text-fluent-accentCyan">
                    {contact.title}
                  </span>
                </div>
                <p className="text-sm font-semibold text-fluent-textSecondary flex items-center space-x-1.5 mt-0.5">
                  <Building2 className="h-3.5 w-3.5 text-fluent-textMuted" />
                  <span>{contact.company}</span>
                  <span className="text-fluent-textMuted">•</span>
                  <MapPin className="h-3.5 w-3.5 text-fluent-textMuted" />
                  <span>{contact.location}</span>
                </p>
              </div>

              {/* Bio snippet */}
              <p className="text-xs text-fluent-textMuted max-w-xl line-clamp-2 leading-relaxed">
                {contact.bio}
              </p>

              {/* Contact Method Links */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-fluent-textSecondary pt-1">
                <a href={`mailto:${contact.email}`} className="flex items-center space-x-1 hover:text-cyan-400">
                  <Mail className="h-3.5 w-3.5 text-fluent-textMuted" />
                  <span>{contact.email}</span>
                </a>
                {contact.phone && (
                  <span className="flex items-center space-x-1">
                    <Phone className="h-3.5 w-3.5 text-fluent-textMuted" />
                    <span>{contact.phone}</span>
                  </span>
                )}
                {contact.linkedin && (
                  <span className="flex items-center space-x-1 text-indigo-400">
                    <Globe className="h-3.5 w-3.5" />
                    <span>{contact.linkedin}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Relationship Metrics & Brief Generator Button */}
          <div className="flex flex-col items-start md:items-end space-y-4 min-w-[220px]">
            
            {/* Health Score Bar */}
            <div className="w-full rounded-xl border border-fluent-border bg-fluent-bg/60 p-3 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-fluent-textMuted">Relationship Score</span>
                <span className="font-bold text-emerald-400">{contact.relationshipScore}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-fluent-primary to-emerald-400 transition-all duration-500"
                  style={{ width: `${contact.relationshipScore}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-fluent-textMuted pt-1">
                <span>{contact.totalMeetingsCount} Meetings Total</span>
                <span>Prefers: <strong className="text-cyan-300">{contact.preferredStyle}</strong></span>
              </div>
            </div>

            {/* CRM Opportunity Value Tag */}
            {contact.crmOpportunityValue && (
              <div className="w-full rounded-lg bg-emerald-950/30 border border-emerald-500/30 px-3 py-1.5 text-xs text-emerald-400 font-medium flex items-center justify-between">
                <span>CRM Opportunity:</span>
                <span className="font-bold">{contact.crmOpportunityValue}</span>
              </div>
            )}

            {/* Quick Brief Action */}
            {onGenerateBriefForContact && (
              <button
                onClick={() => onGenerateBriefForContact(contact.id)}
                className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-fluent-primary to-cyan-500 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:shadow-glowCyan transition-all"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Prepare AI Brief</span>
              </button>
            )}

          </div>
        </div>

        {/* Key Notes Callout */}
        <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-3 text-xs">
          <span className="font-bold text-indigo-300 uppercase tracking-wider text-[10px]">Contextual Persona Notes:</span>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {contact.keyNotes.map((note, idx) => (
              <span key={idx} className="rounded-md bg-indigo-900/40 border border-indigo-700/40 px-2.5 py-1 text-indigo-200">
                • {note}
              </span>
            ))}
          </div>
        </div>

        {/* PDF Deck Page 5 Proof: Hindsight Memory Progression Card */}
        <div className="mt-6 rounded-2xl border border-cyan-500/30 bg-slate-950/60 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-widest">
                Hindsight Memory Evolution: Agent Gets Sharper Over Time
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-400">PDF Slide #05 Proof</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1">
              <span className="rounded bg-slate-800 text-[9px] font-bold text-slate-400 px-2 py-0.5 uppercase">
                Interaction 1 • Generic
              </span>
              <p className="text-slate-400 italic pt-1 text-[11px]">
                "Hi {contact.name.split(' ')[0]}, following up on our conversation. Let me know if you have questions."
              </p>
            </div>

            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3 space-y-1">
              <span className="rounded bg-cyan-950 border border-cyan-500/40 text-[9px] font-bold text-cyan-300 px-2 py-0.5 uppercase">
                Interaction 5 • Context-Aware
              </span>
              <p className="text-cyan-200 text-[11px]">
                "Hi {contact.name.split(' ')[0]} — before Friday: last time you flagged the API rate limit as the rollout blocker. Any movement?"
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3 space-y-1">
              <span className="rounded bg-emerald-950 border border-emerald-500/40 text-[9px] font-bold text-emerald-300 px-2 py-0.5 uppercase">
                Interaction {contact.totalMeetingsCount} • Hyper-Personalized
              </span>
              <p className="text-emerald-200 text-[11px]">
                "{contact.name.split(' ')[0]} opens with product updates and prefers a 15-min call over email threads. This week's 3-line brief is ready."
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 italic pt-1">
            <strong>Trust Rule:</strong> Memory is editable, attributable to a source, and never invents a commitment. Unknown details are labeled "not found".
          </p>
        </div>
      </div>

      {/* Historical Interaction Timeline Container */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-fluent-border pb-4">
          <div>
            <h2 className="text-lg font-bold text-fluent-textPrimary flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-fluent-accentCyan" />
              <span>Historical Interaction Timeline</span>
            </h2>
            <p className="text-xs text-fluent-textMuted">Auto-categorized by AI from past Microsoft Teams transcripts & CRM syncs</p>
          </div>

          {/* Timeline 3 Tabs */}
          <div className="flex items-center space-x-1 bg-fluent-card p-1 rounded-xl border border-fluent-border text-xs">
            
            <button
              onClick={() => setActiveTab('topics')}
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 font-semibold transition-all ${
                activeTab === 'topics'
                  ? 'bg-fluent-primary text-white shadow-md'
                  : 'text-fluent-textSecondary hover:text-fluent-textPrimary hover:bg-fluent-cardHover'
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Discussed Topics</span>
              <span className="ml-1 rounded-full bg-slate-800 px-1.5 py-0.2 text-[10px]">{topics.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('actions')}
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 font-semibold transition-all ${
                activeTab === 'actions'
                  ? 'bg-fluent-primary text-white shadow-md'
                  : 'text-fluent-textSecondary hover:text-fluent-textPrimary hover:bg-fluent-cardHover'
              }`}
            >
              <CheckSquare className="h-3.5 w-3.5" />
              <span>Promised Action Items</span>
              <span className="ml-1 rounded-full bg-slate-800 px-1.5 py-0.2 text-[10px]">{actionItems.length}</span>
            </button>

            <button
              onClick={() => setActiveTab('missed')}
              className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 font-semibold transition-all ${
                activeTab === 'missed'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-fluent-textSecondary hover:text-fluent-textPrimary hover:bg-fluent-cardHover'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
              <span>Missed Follow-ups</span>
              <span className="ml-1 rounded-full bg-red-950 border border-red-500/40 text-red-300 px-1.5 py-0.2 text-[10px] font-bold">
                {missedFollowups.length}
              </span>
            </button>

          </div>
        </div>

        {/* Tab 1: Discussed Topics */}
        {activeTab === 'topics' && (
          <div className="space-y-4">
            {topics.length === 0 ? (
              <p className="text-xs text-fluent-textMuted py-8 text-center">No past discussed topics recorded.</p>
            ) : (
              topics.map((item) => (
                <div key={item.id} className="fluent-card p-5 space-y-2 hover:border-cyan-500/40 transition-all">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-fluent-textPrimary">{item.title}</h3>
                    <span className="text-[11px] text-fluent-textMuted flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{item.date}</span>
                    </span>
                  </div>
                  <p className="text-xs text-fluent-textSecondary leading-relaxed">{item.description}</p>
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="inline-flex items-center space-x-1 rounded bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-cyan-300 border border-slate-700">
                          <Tag className="h-2.5 w-2.5" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Promised Action Items */}
        {activeTab === 'actions' && (
          <div className="space-y-4">
            {actionItems.length === 0 ? (
              <p className="text-xs text-fluent-textMuted py-8 text-center">No promised action items recorded.</p>
            ) : (
              actionItems.map((item) => (
                <div
                  key={item.id}
                  className={`fluent-card p-5 space-y-3 transition-all ${
                    item.status === 'completed' ? 'opacity-75 bg-slate-900/40' : 'hover:border-fluent-primary'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-3">
                      <button
                        onClick={() => toggleActionComplete(item.id)}
                        className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded border transition-colors ${
                          item.status === 'completed'
                            ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                            : 'border-fluent-border bg-fluent-bg hover:border-fluent-accentCyan'
                        }`}
                      >
                        {item.status === 'completed' && <CheckCircle2 className="h-4 w-4" />}
                      </button>
                      <div>
                        <h3 className={`text-sm font-bold ${item.status === 'completed' ? 'line-through text-fluent-textMuted' : 'text-fluent-textPrimary'}`}>
                          {item.title}
                        </h3>
                        <p className="text-xs text-fluent-textSecondary mt-1">{item.description}</p>
                      </div>
                    </div>

                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      item.priority === 'high' ? 'bg-amber-950/60 border border-amber-500/40 text-amber-400' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {item.priority || 'Medium'} Priority
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-fluent-textMuted pt-2 border-t border-fluent-border/40">
                    <span>Assignee: <strong className="text-fluent-textPrimary">{item.assignee || 'Unassigned'}</strong></span>
                    <span>Date Promised: <strong>{item.date}</strong></span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Missed Follow-ups */}
        {activeTab === 'missed' && (
          <div className="space-y-4">
            {missedFollowups.length === 0 ? (
              <p className="text-xs text-fluent-textMuted py-8 text-center">No missed follow-ups! Great job staying on top of deliverables.</p>
            ) : (
              missedFollowups.map((item) => (
                <div key={item.id} className="rounded-xl border border-red-500/40 bg-red-950/20 p-5 space-y-3 shadow-md">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm font-bold text-red-200">{item.title}</h3>
                          <span className="rounded bg-red-500/20 border border-red-500/40 px-2 py-0.2 text-[10px] font-bold text-red-400">
                            OVERDUE
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">{item.description}</p>
                      </div>
                    </div>

                    {/* Interactive Resolve Button */}
                    <button
                      onClick={() => toggleActionComplete(item.id)}
                      className="shrink-0 flex items-center space-x-1.5 rounded-lg border border-emerald-500/50 bg-emerald-950/40 px-3 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition-all cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{item.status === 'completed' ? 'Resolved' : 'Mark Resolved'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-red-300/80 pt-2 border-t border-red-500/20">
                    <span>Origin Meeting: <strong>{item.meetingTitle || 'Past Sync'}</strong></span>
                    <span>Originally Expected: <strong>{item.date}</strong></span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>

    </div>
  );
};
