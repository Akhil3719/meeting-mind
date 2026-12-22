'use client';

import React, { useState } from 'react';
import { Meeting, Contact } from '../lib/types';
import { Clock, Video, Building2, User, ChevronRight, AlertCircle, TrendingUp, Cpu, Calendar, FileText, CheckCircle2 } from 'lucide-react';

interface ExecutiveDashboardProps {
  meetings: Meeting[];
  contacts: Contact[];
  onGenerateBrief: (meetingId: string) => void;
  onViewContact: (contactId: string) => void;
  searchQuery: string;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  meetings,
  contacts,
  onGenerateBrief,
  onViewContact,
  searchQuery,
}) => {
  const [filter, setFilter] = useState<'all' | 'high' | 'deals'>('all');

  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch =
      meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (filter === 'high') return meeting.priority === 'High';
    if (filter === 'deals') return meeting.dealValue && parseInt(meeting.dealValue.replace(/[^0-9]/g, '')) >= 1000000;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Command Center Summary Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-semibold text-blue-400 uppercase tracking-wider">
              <span>Executive Command Center</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100">
              Today's Briefing & Meeting Schedule
            </h1>
            <p className="text-xs text-slate-400 max-w-2xl">
              Hindsight memory engine has synthesized past meeting transcripts, Salesforce deal stages, and email commitments into real-time briefing cards.
            </p>
          </div>

          {/* Metrics Overview Pills */}
          <div className="grid grid-cols-3 gap-3 min-w-[280px]">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-center">
              <p className="text-xl font-bold text-slate-100">{meetings.length}</p>
              <p className="text-[10px] font-semibold text-slate-400 uppercase">Meetings Today</p>
            </div>
            <div className="rounded-lg border border-amber-500/20 bg-amber-950/20 p-3 text-center">
              <p className="text-xl font-bold text-amber-400">3</p>
              <p className="text-[10px] font-semibold text-amber-400/80 uppercase">Open Promises</p>
            </div>
            <div className="rounded-lg border border-red-500/20 bg-red-950/20 p-3 text-center">
              <p className="text-xl font-bold text-red-400">1</p>
              <p className="text-[10px] font-semibold text-red-400/80 uppercase">Overdue</p>
            </div>
          </div>
        </div>

        {/* Live Provider Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3 text-xs text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="font-semibold text-slate-300 flex items-center space-x-1.5">
              <Cpu className="h-3.5 w-3.5 text-blue-400" />
              <span>MCP Data Providers:</span>
            </span>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">MS Graph Calendar</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">Salesforce CRM</span>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">Teams Transcripts</span>
          </div>
          <span className="text-[11px] text-slate-500">Auto-synced via MCP • 14ms latency</span>
        </div>
      </div>

      {/* Agenda Section Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-blue-400" />
          <h2 className="text-base font-bold text-slate-100">Scheduled Sessions ({filteredMeetings.length})</h2>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`rounded px-3 py-1 font-semibold transition-all ${
              filter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Scheduled
          </button>
          <button
            onClick={() => setFilter('high')}
            className={`rounded px-3 py-1 font-semibold transition-all ${
              filter === 'high' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            High Priority
          </button>
          <button
            onClick={() => setFilter('deals')}
            className={`rounded px-3 py-1 font-semibold transition-all ${
              filter === 'deals' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Deals {'>'} $1M
          </button>
        </div>
      </div>

      {/* Meeting Cards List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredMeetings.map((meeting) => {
          const primaryContact = contacts.find((c) => c.id === meeting.primaryContactId);

          return (
            <div
              key={meeting.id}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition-all hover:border-slate-700 shadow-sm space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                
                {/* Meeting Details */}
                <div className="flex-1 space-y-3">
                  
                  {/* Time & Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center space-x-1.5 rounded bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 text-xs font-semibold text-blue-400">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{meeting.time}</span>
                      <span className="opacity-75">({meeting.duration})</span>
                    </div>

                    <div className="flex items-center space-x-1 rounded bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                      <Video className="h-3.5 w-3.5 text-indigo-400" />
                      <span>{meeting.locationOrUrl}</span>
                    </div>

                    {meeting.dealValue && (
                      <div className="flex items-center space-x-1 rounded bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                        <TrendingUp className="h-3.5 w-3.5" />
                        <span>{meeting.dealValue}</span>
                      </div>
                    )}
                  </div>

                  {/* Title & Company */}
                  <div>
                    <h3 className="text-base font-bold text-slate-100">
                      {meeting.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 flex items-center space-x-1.5">
                      <Building2 className="h-3.5 w-3.5 text-slate-500" />
                      <span className="font-semibold text-slate-200">{meeting.company}</span>
                    </p>
                  </div>

                  {/* Primary Contact Card */}
                  {primaryContact && (
                    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 p-3">
                      <div
                        onClick={() => onViewContact(primaryContact.id)}
                        className="flex items-center space-x-3 cursor-pointer group"
                      >
                        <img
                          src={primaryContact.avatar}
                          alt={primaryContact.name}
                          className="h-9 w-9 rounded-full object-cover border border-slate-700 group-hover:border-blue-500 transition-all"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-slate-200 group-hover:text-blue-400">
                              {primaryContact.name}
                            </span>
                            <span className="rounded bg-slate-800 px-1.5 py-0.2 text-[10px] text-slate-300">
                              {primaryContact.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Tone Pref: <strong className="text-blue-300">{primaryContact.preferredStyle}</strong> | Health: <strong className="text-emerald-400">{primaryContact.relationshipScore}%</strong>
                          </p>
                        </div>
                      </div>

                      {/* Attendee Avatars */}
                      <div className="ml-auto flex items-center space-x-1.5">
                        <div className="flex -space-x-1.5 overflow-hidden">
                          {meeting.participants.map((p) => (
                            <img
                              key={p.id}
                              src={p.avatar}
                              alt={p.name}
                              title={`${p.name} (${p.role})`}
                              className="inline-block h-6 w-6 rounded-full ring-2 ring-slate-900 object-cover"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Objectives */}
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Session Objectives:</p>
                    <ul className="text-xs text-slate-300 space-y-1">
                      {meeting.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <span className="text-blue-400 font-bold">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Right Action Bar */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch justify-center gap-2 border-t lg:border-t-0 lg:border-l border-slate-800 pt-3 lg:pt-0 lg:pl-5 min-w-[190px]">
                  
                  <button
                    onClick={() => onGenerateBrief(meeting.id)}
                    className="flex items-center justify-center space-x-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-blue-500 transition-all cursor-pointer"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Prepare AI Brief</span>
                  </button>

                  {primaryContact && (
                    <button
                      onClick={() => onViewContact(primaryContact.id)}
                      className="flex items-center justify-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition-all cursor-pointer"
                    >
                      <User className="h-3.5 w-3.5 text-blue-400" />
                      <span>View Timeline</span>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                    </button>
                  )}

                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
