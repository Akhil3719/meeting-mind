'use client';

import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ExecutiveDashboard } from '../components/ExecutiveDashboard';
import { ContactContextEngine } from '../components/ContactContextEngine';
import { AIBriefingModal } from '../components/AIBriefingModal';
import { SettingsPanel } from '../components/SettingsPanel';
import { McpInspectorModal } from '../components/McpInspectorModal';
import { CaptureNoteModal } from '../components/CaptureNoteModal';
import { CreateContactModal } from '../components/CreateContactModal';
import { MOCK_MEETINGS, MOCK_CONTACTS, MOCK_HISTORICAL_TIMELINE, INITIAL_SETTINGS } from '../lib/mockData';
import { UserSettings, Contact, Meeting, InteractionItem } from '../lib/types';
import { Users, Trophy, Sparkles, Cpu, ChevronRight, Play, PlusCircle, UserPlus } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'contacts' | 'settings'>('dashboard');
  const [meetings, setMeetings] = useState<Meeting[]>(MOCK_MEETINGS);
  const [contacts, setContacts] = useState<Contact[]>(MOCK_CONTACTS);
  const [selectedContactId, setSelectedContactId] = useState<string>(MOCK_CONTACTS[0].id);
  const [briefMeetingId, setBriefMeetingId] = useState<string | null>(null);
  const [isBriefModalOpen, setIsBriefModalOpen] = useState<boolean>(false);
  const [isMcpInspectorOpen, setIsMcpInspectorOpen] = useState<boolean>(false);
  const [isCaptureModalOpen, setIsCaptureModalOpen] = useState<boolean>(false);
  const [isCreateContactModalOpen, setIsCreateContactModalOpen] = useState<boolean>(false);
  const [settings, setSettings] = useState<UserSettings>(INITIAL_SETTINGS);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeContact = contacts.find((c) => c.id === selectedContactId) || contacts[0];
  const activeMeetingForBrief = meetings.find((m) => m.id === briefMeetingId) || meetings[0];
  const contactForBrief = contacts.find((c) => c.id === activeMeetingForBrief.primaryContactId) || contacts[0];

  const handleGenerateBrief = (meetingId: string) => {
    setBriefMeetingId(meetingId);
    setIsBriefModalOpen(true);
  };

  const handleViewContact = (contactId: string) => {
    setSelectedContactId(contactId);
    setActiveTab('contacts');
  };

  const handleGenerateBriefForContact = (contactId: string) => {
    const meeting = meetings.find((m) => m.primaryContactId === contactId) || meetings[0];
    setBriefMeetingId(meeting.id);
    setIsBriefModalOpen(true);
  };

  const handleLaunchJudgeDemo = () => {
    setBriefMeetingId(meetings[0].id);
    setIsBriefModalOpen(true);
  };

  const handleAddContact = (newContact: Contact) => {
    setContacts((prev) => [newContact, ...prev]);
    setSelectedContactId(newContact.id);
    
    // Also create a sample meeting for this contact on the dashboard
    const newMeeting: Meeting = {
      id: `m_custom_${Date.now()}`,
      title: `Executive Prep & Alignment Sync with ${newContact.name}`,
      time: '02:00 PM - 02:30 PM',
      duration: '30 mins',
      date: 'Today',
      status: 'upcoming',
      locationOrUrl: 'Microsoft Teams Link',
      company: newContact.company,
      primaryContactId: newContact.id,
      dealValue: newContact.crmOpportunityValue || '$500,000',
      priority: 'High',
      mcpSources: ['Microsoft Graph', 'Salesforce CRM'],
      objectives: [
        `Align on strategic goals with ${newContact.name}`,
        `Review partnership terms for ${newContact.company}`,
      ],
      participants: [
        {
          id: newContact.id,
          name: newContact.name,
          role: newContact.title,
          avatar: newContact.avatar,
          isHost: true,
        },
      ],
    };

    setMeetings((prev) => [newMeeting, ...prev]);
  };

  const handleSaveNote = (
    contactId: string,
    title: string,
    description: string,
    type: 'topic' | 'action_item' | 'missed_followup'
  ) => {
    const newItem: InteractionItem = {
      id: `h_captured_${Date.now()}`,
      type,
      title,
      description,
      date: 'Just now (Recap Flow)',
      assignee: type === 'action_item' ? 'You (Captured)' : undefined,
      status: type === 'action_item' ? 'pending' : type === 'missed_followup' ? 'overdue' : undefined,
      priority: 'high',
      tags: ['Recap Capture', 'Hindsight Memory'],
    };

    if (!MOCK_HISTORICAL_TIMELINE[contactId]) {
      MOCK_HISTORICAL_TIMELINE[contactId] = [];
    }
    MOCK_HISTORICAL_TIMELINE[contactId].unshift(newItem);

    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === contactId) {
          return {
            ...c,
            totalMeetingsCount: c.totalMeetingsCount + 1,
            relationshipScore: Math.min(100, c.relationshipScore + 2),
          };
        }
        return c;
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-fluent-bg selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Competition Highlight Banner for Evaluators */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-cyan-950 border-b border-cyan-500/30 px-4 py-2 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2 text-cyan-300 font-semibold">
            <Trophy className="h-4 w-4 text-amber-400 animate-bounce" />
            <span>Microsoft Hackathon Prototype: <strong>MeetingMind (Memory-Powered Prep)</strong></span>
            <span className="hidden md:inline text-fluent-textMuted">• "Instead of asking them to repeat the story, continue it."</span>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={() => setIsCreateContactModalOpen(true)}
              className="flex items-center space-x-1 rounded-full bg-purple-500/20 border border-purple-400/50 px-2.5 py-1 text-[11px] font-bold text-purple-300 hover:bg-purple-500 hover:text-white transition-all cursor-pointer"
            >
              <UserPlus className="h-3 w-3" />
              <span>+ New Contact</span>
            </button>

            <button
              onClick={() => setIsCaptureModalOpen(true)}
              className="flex items-center space-x-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition-all cursor-pointer"
            >
              <PlusCircle className="h-3 w-3" />
              <span>01 Capture: Import Note</span>
            </button>

            <button
              onClick={handleLaunchJudgeDemo}
              className="flex items-center space-x-1 rounded-full bg-cyan-500/20 border border-cyan-400/50 px-2.5 py-1 text-[11px] font-bold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-all shadow-glowCyan cursor-pointer"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Launch 1-Click Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedContactName={activeTab === 'contacts' ? activeContact.name : undefined}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenMcpInspector={() => setIsMcpInspectorOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Executive Dashboard View */}
        {activeTab === 'dashboard' && (
          <ExecutiveDashboard
            meetings={meetings}
            contacts={contacts}
            onGenerateBrief={handleGenerateBrief}
            onViewContact={handleViewContact}
            searchQuery={searchQuery}
          />
        )}

        {/* Contact Context Engine View */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            
            {/* Quick Contact Selector Drawer / Bar */}
            <div className="flex items-center justify-between border-b border-fluent-border py-2 gap-3">
              <div className="flex items-center space-x-3 overflow-x-auto py-1">
                <span className="text-xs font-bold text-fluent-textMuted uppercase tracking-wider shrink-0 flex items-center space-x-1">
                  <Users className="h-3.5 w-3.5 text-fluent-accentCyan" />
                  <span>Select Contact:</span>
                </span>
                <div className="flex items-center space-x-2">
                  {contacts.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedContactId(c.id)}
                      className={`flex items-center space-x-2 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-all shrink-0 ${
                        selectedContactId === c.id
                          ? 'border-cyan-400 bg-cyan-950/40 text-cyan-300 shadow-glowCyan'
                          : 'border-fluent-border bg-fluent-card text-fluent-textSecondary hover:border-slate-600'
                      }`}
                    >
                      <img src={c.avatar} alt={c.name} className="h-5 w-5 rounded-full object-cover" />
                      <span>{c.name}</span>
                      <span className="text-[10px] text-slate-400">({c.company.split(' ')[0]})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Create Contact Action Button */}
              <button
                onClick={() => setIsCreateContactModalOpen(true)}
                className="flex items-center space-x-1.5 rounded-xl border border-purple-500/50 bg-purple-950/40 px-3 py-1.5 text-xs font-bold text-purple-300 hover:bg-purple-500 hover:text-white transition-all shrink-0 cursor-pointer shadow-sm"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>+ Add Contact</span>
              </button>
            </div>

            {/* Active Contact Engine View */}
            <ContactContextEngine
              contact={activeContact}
              onBack={() => setActiveTab('dashboard')}
              onGenerateBriefForContact={handleGenerateBriefForContact}
            />

          </div>
        )}

        {/* Settings Panel View */}
        {activeTab === 'settings' && (
          <SettingsPanel
            settings={settings}
            onSaveSettings={setSettings}
          />
        )}

      </main>

      {/* AI Executive Briefing Modal */}
      {isBriefModalOpen && (
        <AIBriefingModal
          meeting={activeMeetingForBrief}
          contact={contactForBrief}
          isOpen={isBriefModalOpen}
          onClose={() => setIsBriefModalOpen(false)}
          defaultStyle={settings.defaultMeetingStyle}
        />
      )}

      {/* MCP Inspector Modal */}
      {isMcpInspectorOpen && (
        <McpInspectorModal
          isOpen={isMcpInspectorOpen}
          onClose={() => setIsMcpInspectorOpen(false)}
        />
      )}

      {/* Capture Note Modal */}
      {isCaptureModalOpen && (
        <CaptureNoteModal
          contacts={contacts}
          isOpen={isCaptureModalOpen}
          onClose={() => setIsCaptureModalOpen(false)}
          onSaveNote={handleSaveNote}
        />
      )}

      {/* Create Contact Modal */}
      {isCreateContactModalOpen && (
        <CreateContactModal
          isOpen={isCreateContactModalOpen}
          onClose={() => setIsCreateContactModalOpen(false)}
          onAddContact={handleAddContact}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-fluent-border bg-fluent-card/40 py-6 text-center text-xs text-fluent-textMuted mt-12">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 MeetingMind AI • Hindsight Memory Challenge Prototype</p>
          <div className="flex items-center space-x-4">
            <span className="text-cyan-400 hover:underline cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              Command Center
            </span>
            <span className="text-purple-400 hover:underline cursor-pointer" onClick={() => setActiveTab('contacts')}>
              Contacts Engine
            </span>
            <span className="text-emerald-400 hover:underline cursor-pointer" onClick={() => setActiveTab('settings')}>
              Preferences
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
