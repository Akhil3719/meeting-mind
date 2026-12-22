'use client';

import React, { useState, useEffect } from 'react';
import { Meeting, Contact, ExecutiveBrief, MeetingStyle } from '../lib/types';
import { simulateAiBriefGeneration, fetchMcpContext, McpContextResult } from '../lib/mcpClient';
import { X, Check, Copy, Sliders, CheckSquare, MessageSquare, Clock, ShieldCheck, FileText, Cpu } from 'lucide-react';

interface AIBriefingModalProps {
  meeting: Meeting;
  contact: Contact;
  isOpen: boolean;
  onClose: () => void;
  defaultStyle?: MeetingStyle;
}

export const AIBriefingModal: React.FC<AIBriefingModalProps> = ({
  meeting,
  contact,
  isOpen,
  onClose,
  defaultStyle = 'Direct',
}) => {
  const [style, setStyle] = useState<MeetingStyle>(contact.preferredStyle || defaultStyle);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [currentStepLog, setCurrentStepLog] = useState<string>('Initializing AI Engine...');
  const [brief, setBrief] = useState<ExecutiveBrief | null>(null);
  const [mcpData, setMcpData] = useState<McpContextResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [deliverables, setDeliverables] = useState<ExecutiveBrief['pendingDeliverables']>([]);

  useEffect(() => {
    if (isOpen) {
      generateBrief(style);
    }
  }, [isOpen]);

  const generateBrief = async (targetStyle: MeetingStyle) => {
    setIsLoading(true);
    setProgressPercent(0);
    setStyle(targetStyle);

    fetchMcpContext(meeting.id).then((res) => setMcpData(res));

    const result = await simulateAiBriefGeneration(meeting.id, targetStyle, (stepMsg, pct) => {
      setCurrentStepLog(stepMsg);
      setProgressPercent(pct);
    });

    setBrief(result);
    setDeliverables(result.pendingDeliverables);
    setIsLoading(false);
  };

  const handleStyleChange = (newStyle: MeetingStyle) => {
    if (newStyle === style) return;
    generateBrief(newStyle);
  };

  const toggleDeliverable = (id: string) => {
    setDeliverables((prev) =>
      prev.map((d) => (d.id === id ? { ...d, completed: !d.completed } : d))
    );
  };

  const copyBriefToClipboard = () => {
    if (!brief) return;
    const text = `EXECUTIVE BRIEF: ${meeting.title}\nContact: ${contact.name} (${contact.title})\nStyle Tone: ${style}\n\nTL;DR Context:\n${brief.tldrContext}\n\nPending Deliverables:\n${deliverables.map((d) => `- [${d.completed ? 'x' : ' '}] ${d.text} (${d.dueDate})`).join('\n')}\n\nStrategic Icebreakers:\n${brief.strategicIcebreakers.map((i) => `• ${i.topic}: ${i.contextReason}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden my-8">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-sm font-bold text-slate-100">Executive Briefing Card</h2>
                <span className="rounded bg-blue-500/10 border border-blue-500/30 text-[10px] font-semibold text-blue-400 px-2 py-0.5">
                  Hindsight Memory Engine
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {meeting.title} • <span className="text-slate-200 font-semibold">{contact.name}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          {/* Loading State */}
          {isLoading ? (
            <div className="py-10 flex flex-col items-center justify-center space-y-5 text-center">
              
              {/* Radial Progress Ring */}
              <div className="relative flex items-center justify-center">
                <svg className="h-24 w-24 -rotate-90 transform">
                  <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="6" className="text-slate-800" fill="transparent" />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#2563EB"
                    strokeWidth="6"
                    strokeDasharray={251.32}
                    strokeDashoffset={251.32 - (251.32 * progressPercent) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-300 ease-out"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-lg font-bold text-slate-100">{progressPercent}%</span>
                  <span className="text-[9px] uppercase tracking-wider text-blue-400 font-semibold">Synthesizing</span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-400">{currentStepLog}</p>
                <p className="text-[11px] text-slate-400">Retrieving MS Graph, Salesforce & Teams Transcripts</p>
              </div>

            </div>
          ) : (
            brief && (
              <>
                {/* Tone Switcher Bar */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div className="flex items-center space-x-2">
                      <Sliders className="h-4 w-4 text-blue-400" />
                      <span className="text-xs font-bold text-slate-200">Communication Preference Tone</span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      Active: <strong className="text-blue-400">{style}</strong>
                    </span>
                  </div>

                  {/* 4 Tone Selector Buttons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['Direct', 'Conversational', 'Technical', 'Executive'] as MeetingStyle[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStyleChange(st)}
                        className={`flex flex-col items-center justify-center rounded-lg p-2 text-xs font-semibold border transition-all cursor-pointer ${
                          style === st
                            ? 'border-blue-500 bg-blue-600/20 text-blue-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <span>{st}</span>
                        <span className="text-[9px] font-normal text-slate-400 mt-0.5">
                          {st === 'Direct' && 'Concise & Data-first'}
                          {st === 'Conversational' && 'Warm & Contextual'}
                          {st === 'Technical' && 'Architecture & SLA'}
                          {st === 'Executive' && 'Strategic & ROI'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section 1: TL;DR Context */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-blue-400" />
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">TL;DR Relationship & Deal Context</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {brief.tldrContext}
                  </p>
                </div>

                {/* Section 2: Metrics */}
                {brief.keyFinancialMetrics && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {brief.keyFinancialMetrics.map((metric, idx) => (
                      <div key={idx} className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-center">
                        <p className="text-[10px] font-semibold text-slate-400 uppercase">{metric.label}</p>
                        <p className="text-base font-bold text-emerald-400 mt-0.5">{metric.value}</p>
                        {metric.change && (
                          <span className="text-[10px] font-semibold text-blue-300">{metric.change}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Section 3: Deliverables Checklist */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckSquare className="h-4 w-4 text-amber-400" />
                      <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                        Pending Deliverables ({deliverables.filter((d) => !d.completed).length} Outstanding)
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {deliverables.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleDeliverable(item.id)}
                        className={`flex items-start space-x-3 rounded-lg border p-3 cursor-pointer transition-all ${
                          item.completed
                            ? 'border-slate-800 bg-slate-900/40 opacity-70'
                            : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                        }`}
                      >
                        <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          item.completed ? 'border-emerald-500 bg-emerald-500 text-slate-950' : 'border-slate-700'
                        }`}>
                          {item.completed && <Check className="h-3 w-3" />}
                        </div>
                        <div className="flex-1">
                          <p className={`text-xs ${item.completed ? 'line-through text-slate-500' : 'text-slate-200 font-medium'}`}>
                            {item.text}
                          </p>
                          <span className="text-[10px] font-semibold text-amber-400 mt-1 inline-block">
                            {item.dueDate}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 4: Strategic Icebreakers */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4 text-indigo-400" />
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                      Strategic Conversation Starters
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {brief.strategicIcebreakers.map((icebreaker, idx) => (
                      <div key={idx} className="rounded-lg border border-slate-800 bg-slate-900 p-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="rounded bg-indigo-950 border border-indigo-500/30 text-[9px] font-bold text-indigo-300 px-2 py-0.5">
                            {icebreaker.category}
                          </span>
                          <span className="text-xs font-bold text-slate-200">{icebreaker.topic}</span>
                        </div>
                        <p className="text-xs text-slate-300 pt-1 leading-relaxed">
                          {icebreaker.contextReason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* MCP Context Ground Truth */}
                {brief.mcpContextHighlights && (
                  <div className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 space-y-1.5">
                    <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400">
                      <Cpu className="h-3.5 w-3.5 text-blue-400" />
                      <span>Synthesized MCP Ground Truth:</span>
                    </div>
                    <div className="space-y-1 text-xs text-slate-300 font-mono">
                      {brief.mcpContextHighlights.map((hl, idx) => (
                        <div key={idx} className="rounded bg-slate-900 p-2 border border-slate-800">
                          <span className="text-blue-400 font-bold">[{hl.source}]</span> <span className="text-slate-400">({hl.timestamp}):</span> {hl.snippet}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )
          )}

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950 px-6 py-4">
          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Zero-Trust Grounded Answer Engine</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={copyBriefToClipboard}
              disabled={isLoading}
              className="flex items-center justify-center space-x-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-700 transition-all cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-blue-400" />}
              <span>{copied ? 'Copied!' : 'Copy Brief'}</span>
            </button>

            <button
              onClick={onClose}
              className="rounded-lg bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-500 transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
