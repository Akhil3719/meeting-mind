'use client';

import React, { useState } from 'react';
import { Cpu, ShieldCheck, Database, FileCode, CheckCircle, Terminal, X, RefreshCw } from 'lucide-react';

interface McpInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const McpInspectorModal: React.FC<McpInspectorModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'calendar' | 'crm' | 'transcripts'>('calendar');

  if (!isOpen) return null;

  const calendarPayload = {
    mcp_version: "2026-09-01",
    provider: "Microsoft Graph Calendar API v1.0",
    protocol: "Model Context Protocol / Context Stream",
    endpoint: "https://graph.microsoft.com/v1.0/me/events/m1",
    payload: {
      id: "evt_m1_acme",
      subject: "Acme Executive Briefing & Expansion Deal Review",
      start_time: "2026-09-28T10:30:00Z",
      organizer: { name: "Sarah Jenkins", email: "sarah.jenkins@acmeenterprise.com" },
      attendees_count: 3,
      context_flags: ["HighPriority", "DealStage:Contract", "SLA:Overdue"],
    }
  };

  const crmPayload = {
    mcp_version: "2026-09-01",
    provider: "Salesforce Lightning CRM API v58.0",
    protocol: "Model Context Protocol / CRM Adapter",
    endpoint: "https://acme.my.salesforce.com/services/data/v58.0/sobjects/Opportunity/opp_c1",
    payload: {
      opportunity_id: "opp_acme_1400k",
      account_name: "Acme Enterprise Solutions",
      amount_usd: 1400000,
      stage: "Executive Review / Closing",
      probability: 0.85,
      competitors_flagged: [],
      next_step: "Deliver 10k concurrent benchmark report",
    }
  };

  const transcriptPayload = {
    mcp_version: "2026-09-01",
    provider: "Microsoft Teams Audio Intelligence API",
    protocol: "Model Context Protocol / NLP Transcript Index",
    endpoint: "https://api.teams.microsoft.com/v1/transcripts/search",
    payload: {
      meeting_id: "teams_call_sep_22",
      total_duration_mins: 44,
      nlp_commitments_extracted: [
        { speaker: "You", promise: "Deliver benchmark report (<100ms)", due: "2026-09-22", status: "Overdue" },
        { speaker: "Sarah Jenkins", promise: "Confirm 15% volume break signoff", due: "2026-09-25", status: "Pending" },
      ],
      sentiment_score: 0.92,
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-2xl border border-fluent-border bg-fluent-card shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-fluent-border bg-slate-900 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/40">
              <Cpu className="h-5 w-5 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-fluent-textPrimary flex items-center space-x-2">
                <span>Model Context Protocol (MCP) Live Inspector</span>
                <span className="rounded bg-emerald-950 border border-emerald-500/40 text-[10px] text-emerald-400 px-2 py-0.5 font-mono">
                  v2026.09
                </span>
              </h2>
              <p className="text-[11px] text-fluent-textMuted">Real-time schema telemetry queried from MS Graph & Salesforce</p>
            </div>
          </div>

          <button onClick={onClose} className="text-fluent-textMuted hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-fluent-border bg-slate-950 px-6 pt-3 space-x-2 text-xs">
          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-3 py-2 font-mono font-semibold border-b-2 transition-all ${
              activeTab === 'calendar' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            graph.calendar.v1
          </button>
          <button
            onClick={() => setActiveTab('crm')}
            className={`px-3 py-2 font-mono font-semibold border-b-2 transition-all ${
              activeTab === 'crm' ? 'border-purple-400 text-purple-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            salesforce.crm.v58
          </button>
          <button
            onClick={() => setActiveTab('transcripts')}
            className={`px-3 py-2 font-mono font-semibold border-b-2 transition-all ${
              activeTab === 'transcripts' ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            teams.transcripts.nlp
          </button>
        </div>

        {/* JSON Code Viewer */}
        <div className="p-6 bg-slate-950 font-mono text-xs overflow-x-auto max-h-[60vh]">
          <pre className="text-cyan-300 leading-relaxed">
            {JSON.stringify(
              activeTab === 'calendar' ? calendarPayload : activeTab === 'crm' ? crmPayload : transcriptPayload,
              null,
              2
            )}
          </pre>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-fluent-border bg-slate-900 px-6 py-3 text-xs text-fluent-textMuted">
          <span className="flex items-center space-x-1.5 text-emerald-400 font-medium">
            <CheckCircle className="h-3.5 w-3.5" />
            <span>MCP Connection Healthy (Latency: 14ms)</span>
          </span>
          <button onClick={onClose} className="rounded-lg bg-fluent-primary px-4 py-1.5 text-xs font-bold text-white">
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
