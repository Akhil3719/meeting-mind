export type MeetingStyle = 'Direct' | 'Conversational' | 'Technical' | 'Executive';

export interface InteractionItem {
  id: string;
  type: 'topic' | 'action_item' | 'missed_followup';
  title: string;
  description: string;
  date: string;
  meetingTitle?: string;
  assignee?: string;
  status?: 'completed' | 'pending' | 'overdue';
  priority?: 'high' | 'medium' | 'low';
  tags?: string[];
}

export interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  email: string;
  phone?: string;
  linkedin?: string;
  location: string;
  relationshipScore: number; // 0 to 100
  preferredStyle: MeetingStyle;
  bio: string;
  totalMeetingsCount: number;
  lastInteractionDate: string;
  crmOpportunityValue?: string;
  keyNotes: string[];
}

export interface Participant {
  id: string;
  name: string;
  role: string;
  avatar: string;
  isHost?: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  time: string;
  duration: string;
  date: string;
  status: 'upcoming' | 'in_progress' | 'completed';
  locationOrUrl: string;
  company: string;
  primaryContactId: string;
  participants: Participant[];
  dealValue?: string;
  mcpSources: ('Microsoft Graph' | 'Salesforce CRM' | 'Teams Transcripts' | 'Outlook Mail')[];
  objectives: string[];
  priority: 'High' | 'Normal';
}

export interface ExecutiveBrief {
  meetingId: string;
  contactId: string;
  generatedAt: string;
  meetingStyle: MeetingStyle;
  tldrContext: string;
  pendingDeliverables: {
    id: string;
    text: string;
    dueDate: string;
    completed: boolean;
    urgency: 'high' | 'medium' | 'low';
  }[];
  strategicIcebreakers: {
    category: string;
    topic: string;
    contextReason: string;
  }[];
  keyFinancialMetrics?: {
    label: string;
    value: string;
    change?: string;
  }[];
  mcpContextHighlights: {
    source: string;
    timestamp: string;
    snippet: string;
  }[];
}

export interface UserSettings {
  defaultMeetingStyle: MeetingStyle;
  sendBriefPriorMins: number; // e.g. 15
  highlightFinancialMetrics: boolean;
  flagOverdueFollowups: boolean;
  autoExtractCommitments: boolean;
  enableNotifications: boolean;
  connectedMcpSources: {
    msGraphCalendar: boolean;
    salesforceCrm: boolean;
    teamsTranscripts: boolean;
    outlookEmail: boolean;
    notionNotes: boolean;
  };
}
