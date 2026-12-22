'use client';

import React, { useState } from 'react';
import { UserSettings, MeetingStyle } from '../lib/types';
import { INITIAL_SETTINGS } from '../lib/mockData';
import { Settings, Sliders, Bell, Cpu, ShieldCheck, Check, Save, Sparkles, RefreshCw } from 'lucide-react';

interface SettingsPanelProps {
  settings: UserSettings;
  onSaveSettings: (newSettings: UserSettings) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings: initialSettings,
  onSaveSettings,
}) => {
  const [settings, setSettings] = useState<UserSettings>(initialSettings);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleToggle = (key: keyof UserSettings) => {
    if (typeof settings[key] === 'boolean') {
      setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  const handleMcpToggle = (sourceKey: keyof UserSettings['connectedMcpSources']) => {
    setSettings((prev) => ({
      ...prev,
      connectedMcpSources: {
        ...prev.connectedMcpSources,
        [sourceKey]: !prev.connectedMcpSources[sourceKey],
      },
    }));
  };

  const handleSave = () => {
    onSaveSettings(settings);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-fluent-border bg-fluent-card p-6 sm:p-8 shadow-fluent">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-bold text-fluent-accentCyan uppercase tracking-widest">
              <Settings className="h-4 w-4" />
              <span>MeetingPrep AI Learning & Preferences</span>
            </div>
            <h1 className="text-2xl font-extrabold text-fluent-textPrimary">Configuration Center</h1>
            <p className="text-xs text-fluent-textSecondary">
              Tailor default AI briefing tones, delivery schedules, and Model Context Protocol (MCP) data integrations.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-fluent-primary to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:shadow-glowCyan transition-all"
          >
            {savedSuccess ? <Check className="h-4 w-4 text-white" /> : <Save className="h-4 w-4" />}
            <span>{savedSuccess ? 'Preferences Saved!' : 'Save Preferences'}</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-xs font-semibold text-emerald-400 flex items-center space-x-2 animate-fadeIn">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>Your AI briefing preferences have been updated and synchronized across all meetings.</span>
        </div>
      )}

      {/* Section 1: Default Meeting Style Tone */}
      <div className="rounded-2xl border border-fluent-border bg-fluent-card p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <Sliders className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-bold text-fluent-textPrimary">Default Briefing Tone & Style</h2>
        </div>
        <p className="text-xs text-fluent-textMuted">
          Select your preferred default tone when generating executive briefs for upcoming calls.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {(['Direct', 'Conversational', 'Technical', 'Executive'] as MeetingStyle[]).map((st) => (
            <button
              key={st}
              onClick={() => setSettings({ ...settings, defaultMeetingStyle: st })}
              className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all ${
                settings.defaultMeetingStyle === st
                  ? 'border-cyan-400 bg-cyan-950/30 text-white shadow-glowCyan'
                  : 'border-fluent-border bg-fluent-bg/60 text-fluent-textSecondary hover:border-slate-600'
              }`}
            >
              <span className="text-xs font-bold text-fluent-textPrimary">{st}</span>
              <span className="text-[10px] text-fluent-textMuted mt-1">
                {st === 'Direct' && 'Concise & bulleted'}
                {st === 'Conversational' && 'Relationship focused'}
                {st === 'Technical' && 'Architecture & SLA heavy'}
                {st === 'Executive' && 'Strategic summary'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Section 2: Automated Preparation Rules */}
      <div className="rounded-2xl border border-fluent-border bg-fluent-card p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <Bell className="h-4 w-4 text-indigo-400" />
          <h2 className="text-sm font-bold text-fluent-textPrimary">Automated Preparation Rules</h2>
        </div>

        <div className="space-y-3 pt-1">
          
          {/* Rule 1 */}
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Send Executive Brief 15 Minutes Prior</p>
              <p className="text-[11px] text-fluent-textMuted">Receive push notification & email summary before every scheduled meeting.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableNotifications}
              onChange={() => handleToggle('enableNotifications')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-400 focus:ring-cyan-400"
            />
          </div>

          {/* Rule 2 */}
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Highlight Financial & CRM Revenue Metrics</p>
              <p className="text-[11px] text-fluent-textMuted">Automatically surface active deal pipeline value and contraction risks.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.highlightFinancialMetrics}
              onChange={() => handleToggle('highlightFinancialMetrics')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-400 focus:ring-cyan-400"
            />
          </div>

          {/* Rule 3 */}
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Flag Overdue Follow-ups with High Alert Status</p>
              <p className="text-[11px] text-fluent-textMuted">Elevate unfulfilled commitments from past meetings directly into the brief header.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.flagOverdueFollowups}
              onChange={() => handleToggle('flagOverdueFollowups')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-400 focus:ring-cyan-400"
            />
          </div>

          {/* Rule 4 */}
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Auto-Extract Commitments from Teams Transcripts</p>
              <p className="text-[11px] text-fluent-textMuted">Use NLP to parse action item promises made by both you and attendees.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoExtractCommitments}
              onChange={() => handleToggle('autoExtractCommitments')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-400 focus:ring-cyan-400"
            />
          </div>

        </div>
      </div>

      {/* Section 3: Connected MCP Integrations */}
      <div className="rounded-2xl border border-fluent-border bg-fluent-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cpu className="h-4 w-4 text-emerald-400" />
            <h2 className="text-sm font-bold text-fluent-textPrimary">Connected MCP Data Connectors</h2>
          </div>
          <span className="rounded bg-emerald-950 border border-emerald-500/40 text-[10px] font-bold text-emerald-400 px-2 py-0.5">
            Model Context Protocol
          </span>
        </div>
        <p className="text-xs text-fluent-textMuted">
          Toggle real-time data sources queried by the AI Briefing Agent.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Microsoft Graph Calendar</p>
              <p className="text-[10px] text-fluent-textMuted">Upcoming events, attendees & links</p>
            </div>
            <input
              type="checkbox"
              checked={settings.connectedMcpSources.msGraphCalendar}
              onChange={() => handleMcpToggle('msGraphCalendar')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-400"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Salesforce / HubSpot CRM</p>
              <p className="text-[10px] text-fluent-textMuted">Deal stages, account notes & revenue</p>
            </div>
            <input
              type="checkbox"
              checked={settings.connectedMcpSources.salesforceCrm}
              onChange={() => handleMcpToggle('salesforceCrm')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-400"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Teams Meeting Transcripts</p>
              <p className="text-[10px] text-fluent-textMuted">NLP audio transcript ingestion</p>
            </div>
            <input
              type="checkbox"
              checked={settings.connectedMcpSources.teamsTranscripts}
              onChange={() => handleMcpToggle('teamsTranscripts')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-400"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl border border-fluent-border bg-fluent-bg/60">
            <div>
              <p className="text-xs font-bold text-fluent-textPrimary">Outlook Email Threads</p>
              <p className="text-[10px] text-fluent-textMuted">Recent message exchanges & attachments</p>
            </div>
            <input
              type="checkbox"
              checked={settings.connectedMcpSources.outlookEmail}
              onChange={() => handleMcpToggle('outlookEmail')}
              className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-emerald-400"
            />
          </div>

        </div>
      </div>

    </div>
  );
};
