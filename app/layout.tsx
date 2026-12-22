import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MeetingPrep AI | Intelligent Briefing Agent for Professionals',
  description: 'Enterprise contextual briefing platform synthesizing Microsoft Graph calendar events, Salesforce CRM data, and Teams meeting transcripts into real-time executive summaries.',
  keywords: ['MeetingPrep AI', 'Executive Briefing', 'Contextual Insights', 'AI Sales Prep', 'Microsoft Graph', 'CRM Integration'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-fluent-bg text-fluent-textPrimary antialiased selection:bg-cyan-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
