import { ExecutiveBrief, MeetingStyle } from './types';
import { MOCK_BRIEFS, MOCK_MEETINGS, MOCK_CONTACTS, MOCK_HISTORICAL_TIMELINE } from './mockData';

export interface McpContextResult {
  graphCalendarEvent: any;
  crmOpportunity: any;
  transcriptsCount: number;
  recentEmailsCount: number;
  contextLogs: string[];
}

export async function fetchMcpContext(meetingId: string): Promise<McpContextResult> {
  const meeting = MOCK_MEETINGS.find((m) => m.id === meetingId) || MOCK_MEETINGS[0];
  const contact = MOCK_CONTACTS.find((c) => c.id === meeting.primaryContactId) || MOCK_CONTACTS[0];

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        graphCalendarEvent: {
          eventId: `evt_${meeting.id}`,
          subject: meeting.title,
          organizer: contact.email,
          attendees: meeting.participants.map((p) => p.name),
        },
        crmOpportunity: {
          opportunityId: `opp_${contact.id}`,
          accountName: contact.company,
          amount: meeting.dealValue || '$500,000',
          stage: 'Contract Negotiation',
        },
        transcriptsCount: 3,
        recentEmailsCount: 12,
        contextLogs: [
          `Connected to MS Graph API (v1.0 /me/events/${meeting.id})`,
          `Fetched 3 Teams meeting transcripts for ${contact.name}`,
          `Queried Salesforce Lightning CRM Opportunity (${contact.company})`,
          `Extracted 4 pending action items & 2 overdue follow-ups`,
        ],
      });
    }, 600);
  });
}

export async function simulateAiBriefGeneration(
  meetingId: string,
  style: MeetingStyle,
  onProgress?: (step: string, percent: number) => void
): Promise<ExecutiveBrief> {
  const steps = [
    { step: 'Initializing MCP Context Agent & connecting to MS Graph...', percent: 15 },
    { step: 'Ingesting past Teams transcripts & email threads...', percent: 40 },
    { step: 'Cross-referencing Salesforce CRM opportunity metrics & SLAs...', percent: 65 },
    { step: `Synthesizing Executive Brief tailored to "${style}" tone...`, percent: 85 },
    { step: 'Finalizing Briefing Package with strategic icebreakers...', percent: 100 },
  ];

  for (const s of steps) {
    if (onProgress) {
      onProgress(s.step, s.percent);
    }
    await new Promise((r) => setTimeout(r, 450));
  }

  // Return generated or fallback brief
  if (MOCK_BRIEFS[meetingId] && MOCK_BRIEFS[meetingId][style]) {
    return MOCK_BRIEFS[meetingId][style];
  }

  // Generic generated fallback
  const meeting = MOCK_MEETINGS.find((m) => m.id === meetingId) || MOCK_MEETINGS[0];
  const contact = MOCK_CONTACTS.find((c) => c.id === meeting.primaryContactId) || MOCK_CONTACTS[0];
  const timeline = MOCK_HISTORICAL_TIMELINE[contact.id] || [];
  const actionItems = timeline.filter((t) => t.type === 'action_item');

  return {
    meetingId,
    contactId: contact.id,
    generatedAt: 'Just now (Real-time MCP Synthesis)',
    meetingStyle: style,
    tldrContext: `${contact.name} (${contact.title} at ${contact.company}) prefers a ${style.toLowerCase()} communication approach. You have held ${contact.totalMeetingsCount} meetings together with a strong relationship score of ${contact.relationshipScore}%. Today's main focus is to achieve alignment on ${meeting.objectives[0] || 'strategic milestones'}.`,
    pendingDeliverables: actionItems.slice(0, 3).map((item, idx) => ({
      id: item.id || `del_${idx}`,
      text: item.title,
      dueDate: item.status === 'overdue' ? 'Overdue' : 'Due Soon',
      completed: item.status === 'completed',
      urgency: item.priority || 'high',
    })),
    strategicIcebreakers: [
      {
        category: 'Personal Context',
        topic: `${contact.company} Growth`,
        contextReason: `Congratulate ${contact.name} on recent strategic milestones at ${contact.company}.`,
      },
      {
        category: 'Technical / Operations',
        topic: 'System Metrics',
        contextReason: 'Review integration status and verify technical requirements.',
      },
    ],
    keyFinancialMetrics: meeting.dealValue
      ? [{ label: 'Deal Scope', value: meeting.dealValue, change: 'Active' }]
      : undefined,
    mcpContextHighlights: [
      {
        source: 'Microsoft Graph Calendar',
        timestamp: 'Synced Today',
        snippet: `Meeting with ${contact.name} regarding ${meeting.title}`,
      },
      {
        source: 'Salesforce CRM',
        timestamp: 'Synced 1hr ago',
        snippet: `Account: ${contact.company} | Stage: Active Negotiation`,
      },
    ],
  };
}
