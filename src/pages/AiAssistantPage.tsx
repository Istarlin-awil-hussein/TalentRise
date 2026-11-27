import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Info,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useApp } from '../context/AuthContext';
import { ChatMessage, UserProfile } from '../types';
import { calculateJobMatch } from '../utils/matching';

const QUICK_PROMPTS = [
  {
    label: 'Transferable Skills',
    prompt:
      'Analyze my current background and identify my top transferable skills for international employers.',
  },
  {
    label: 'Improve Profile & CV',
    prompt:
      'Write a sharp, ATS-ready CV professional summary and 3 impact-focused bullet points tailored to my profile.',
  },
  {
    label: 'Tailored Cover Letter',
    prompt:
      'Draft a concise, confident cover letter highlighting my technical and cross-cultural strengths.',
  },
  {
    label: 'Interview Preparation',
    prompt:
      'Give me 4 likely behavioral and technical interview questions for my target field with STAR answer frameworks.',
  },
  {
    label: 'Skill Gap Analysis',
    prompt:
      'Identify key skill gaps between my profile and current opportunities, and suggest a 4-week bridging plan.',
  },
  {
    label: 'Career Pathways',
    prompt:
      'Suggest 3 practical career pathways—including bridge roles—that leverage my existing experience.',
  },
];

function generateDemoAssistantResponse(
  prompt: string,
  user: UserProfile | null,
  topJobTitle: string | undefined,
  missingSkills: string[]
): string {
  const name = user?.fullName || 'Professional';
  const field = user?.professionalField || 'your professional field';
  const country = user?.country || 'your host country';
  const years = user?.yearsExperience ?? 3;
  const skillList =
    user && user.skills.length > 0
      ? user.skills.map((s) => s.name).join(', ')
      : 'analytical problem solving, cross-cultural collaboration, project coordination';

  const q = prompt.toLowerCase();

  if (q.includes('cover letter')) {
    return `[TalentBridge AI Demonstration Mode]

Dear Hiring Team,

I am writing to express my interest in ${topJobTitle ? `the ${topJobTitle} role` : `opportunities in ${field}`}. With ${years} years of hands-on experience in ${field} and applied expertise across ${skillList}, I bring a track record of delivering structured, reliable outcomes across multidisciplinary teams.

In my previous roles, I focused on translating complex operational requirements into clear deliverables, collaborating across diverse stakeholders, and adapting rapidly to new tooling and regulatory standards. Now based in ${country}, I am eager to contribute my technical rigor and commitment to continuous learning to your team.

Thank you for your consideration. I welcome the opportunity to discuss how my skills align with your goals.

Sincerely,
${name}`;
  }

  if (q.includes('cv') || q.includes('summary') || q.includes('profile')) {
    return `[TalentBridge AI Demonstration Mode]

Recommended CV Professional Summary for ${name}:
"${field} professional with ${years}+ years of international experience delivering measurable projects across ${skillList}. Skilled at rapid onboarding into new regulatory and technical environments in ${country}, with a focus on clear documentation and collaborative execution."

3 Stronger Achievement Bullets to Adapt:
1. Delivered [project/system name] using ${user?.skills[0]?.name || 'core domain tools'}, improving team turnaround or reliability by [X%].
2. Coordinated cross-functional workflows across [X] stakeholders, maintaining clear documentation and on-schedule milestones.
3. Translated complex technical or operational specifications for non-specialist teams, reducing onboarding friction.`;
  }

  if (q.includes('interview')) {
    return `[TalentBridge AI Demonstration Mode]

Interview Preparation Plan for ${field} (${country}):

1. "Walk me through a complex problem you solved with limited resources."
   - Use STAR: 20s Situation/Task, 60s Action you personally led, 20s measurable Result.
2. "How do you adapt when joining a team with unfamiliar standards or tooling?"
   - Emphasize structured documentation review, early clarifying questions, and fast prototyping.
3. "Tell us about a time you collaborated across language or cultural boundaries."
   - Highlight active listening, written recaps, and shared milestone clarity.
4. Role-Specific Technical Check:
   - Be ready to explain trade-offs in ${skillList}.`;
  }

  if (q.includes('gap') || q.includes('bridging') || q.includes('plan')) {
    const gapsText =
      missingSkills.length > 0
        ? missingSkills.slice(0, 5).join(', ')
        : 'host-country domain terminology, standardized certification prep, local workflow tools';
    return `[TalentBridge AI Demonstration Mode]

4-Week Skill Gap & Development Plan for ${name}:

Observed Gap Areas Relative to Marketplace Listings:
- ${gapsText}

Weekly Roadmap:
- Week 1 (Audit & Focus): Pick 2 high-frequency skills (${missingSkills[0] || 'core tool'}) and complete 1 hands-on tutorial.
- Week 2 (Portfolio Artifact): Publish 1 sanitized case study or GitHub project demonstrating those skills.
- Week 3 (Credential & Readiness): Update your Credential Readiness Checklist and host-country CV summary.
- Week 4 (Mentorship & Applications): Book a Mentor review session and apply to 3 matched roles.`;
  }

  return `[TalentBridge AI Demonstration Mode]

Transferable Skills & Career Pathway Analysis for ${name} (${field} · ${country}):

1. Core Transferable Strengths:
   - Technical & Domain Toolkit: ${skillList}
   - Cross-Border Adaptability: Navigating new institutional systems and multilingual environments demonstrates resilience and fast ramp-up capability.

2. Practical Career Pathways:
   - Direct Role Alignment: Target mid-level ${field} teams prioritizing skills-based assessments${topJobTitle ? ` (e.g., ${topJobTitle})` : ''}.
   - Bridge / Adjacent Roles: Operations coordination, technical support, or compliance documentation roles while any formal credential recognition completes.
   - Distributed Remote Teams: Leverage international time-zone flexibility and written async clarity.

Note: Deploy to Netlify with a server-side GEMINI_API_KEY to enable live Gemini responses.`;
}

export const AiAssistantPage: React.FC = () => {
  const { user, jobs } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content:
        'Welcome to the TalentBridge AI Career Assistant. Choose a quick action above or ask a question about transferable skills, CV summaries, cover letters, interview preparation, or bridging pathways.',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [includeProfileContext, setIncludeProfileContext] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [assistantMode, setAssistantMode] = useState<'unknown' | 'live' | 'demo'>('unknown');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const topMatchInfo = useMemo(() => {
    if (!user || jobs.length === 0) return { title: undefined, missing: [] as string[] };
    const ranked = [...jobs]
      .map((j) => ({ j, m: calculateJobMatch(user, j) }))
      .sort((a, b) => b.m.percentage - a.m.percentage);
    return {
      title: ranked[0]?.j.title,
      missing: ranked[0]?.m.missingSkills || [],
    };
  }, [jobs, user]);

  const sendPrompt = async (promptText: string) => {
    const cleanPrompt = promptText.trim();
    if (!cleanPrompt || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: cleanPrompt,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsSending(true);

    setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, 50);

    try {
      const response = await fetch('/.netlify/functions/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: cleanPrompt,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          profileContext:
            includeProfileContext && user
              ? {
                  fullName: user.fullName,
                  field: user.professionalField,
                  country: user.country,
                  educationLevel: user.educationLevel,
                  yearsExperience: user.yearsExperience,
                  skills: user.skills.map((s) => s.name),
                }
              : null,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Serverless function not running in local static preview.');
      }

      const data = await response.json();

      if (data.configured === false || data.mode === 'demo') {
        setAssistantMode('demo');
        const demoReply = generateDemoAssistantResponse(
          cleanPrompt,
          includeProfileContext ? user : null,
          topMatchInfo.title,
          topMatchInfo.missing
        );
        setMessages((prev) => [
          ...prev,
          {
            id: `ast-${Date.now()}`,
            role: 'assistant',
            content: demoReply,
            timestamp: new Date().toISOString(),
            mode: 'demo',
          },
        ]);
      } else if (!response.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: `Error from Gemini service: ${data.error || 'Request failed.'}`,
            timestamp: new Date().toISOString(),
          },
        ]);
      } else {
        setAssistantMode('live');
        setMessages((prev) => [
          ...prev,
          {
            id: `ast-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
            timestamp: new Date().toISOString(),
            mode: 'live',
          },
        ]);
      }
    } catch {
      // Local Vite dev preview without Netlify Functions runtime falls back cleanly to labelled Demo Mode
      setAssistantMode('demo');
      const demoReply = generateDemoAssistantResponse(
        cleanPrompt,
        includeProfileContext ? user : null,
        topMatchInfo.title,
        topMatchInfo.missing
      );
      setMessages((prev) => [
        ...prev,
        {
          id: `ast-${Date.now()}`,
          role: 'assistant',
          content: demoReply,
          timestamp: new Date().toISOString(),
          mode: 'demo',
        },
      ]);
    } finally {
      setIsSending(false);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      }, 60);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>AI Career Assistant · Server-Proxied Gemini Integration</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
              Career Pathways, CV &amp; Interview Coach
            </h1>
            <p className="text-sm text-slate-600">
              Identify transferable skills, draft CVs and cover letters, prepare for interviews, and
              explore bridging pathways.
            </p>
          </div>

          <div className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 max-w-xs">
            <div className="font-semibold text-[#0A192F]">
              {assistantMode === 'live'
                ? 'Live Gemini API Connected'
                : assistantMode === 'demo'
                ? 'AI Demonstration Mode Active'
                : 'Ready (Netlify Proxy / Demo Fallback)'}
            </div>
            <p className="text-slate-500 mt-0.5">
              {assistantMode === 'live'
                ? 'Responses powered by server-side GEMINI_API_KEY.'
                : 'Requests run through netlify/functions/gemini.js and seamlessly use profile-aware demo mode when no server API key is present.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar Prompts & Context */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h2 className="font-display text-sm font-bold text-[#0A192F]">
                Guided Career Actions
              </h2>
              <div className="space-y-2">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp.label}
                    type="button"
                    disabled={isSending}
                    onClick={() => sendPrompt(qp.prompt)}
                    className="w-full text-left px-3.5 py-2.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-[#1D4ED8] border border-slate-200 rounded-lg transition-colors"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeProfileContext}
                  onChange={(e) => setIncludeProfileContext(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-blue-700"
                />
                <span>
                  <strong className="block text-[#0A192F]">Personalize with my profile</strong>
                  {user
                    ? `Shares your field (${user.professionalField}), country (${user.country}), and ${user.skills.length} listed skills with the assistant.`
                    : 'Sign in to inject your saved skills and experience automatically.'}
                </span>
              </label>

              <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-500">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Privacy reminder: Do not paste passport numbers, refugee IDs, or private
                  government identifiers into chat prompts.
                </span>
              </div>
            </div>
          </div>

          {/* Chat Workspace */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 flex flex-col h-[560px]">
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-[#0F2544] text-white flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-slate-50 border border-slate-200 text-slate-800'
                    }`}
                  >
                    <div>{msg.content}</div>
                    {msg.role === 'assistant' && msg.id !== 'welcome-msg' && (
                      <div className="mt-2 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                        <span>
                          {msg.mode === 'live' ? 'Gemini API response' : 'Demonstration mode output'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.content)}
                          className="inline-flex items-center gap-1 text-slate-600 hover:text-[#0A192F] font-medium"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-teal-700" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
              ))}

              {isSending && (
                <div className="flex gap-3 items-center text-xs text-slate-500">
                  <div className="w-8 h-8 rounded-lg bg-[#0F2544] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4 animate-pulse" aria-hidden="true" />
                  </div>
                  <span>Preparing structured career guidance...</span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="p-4 border-t border-slate-200 flex items-center gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about CV bullets, transferable skills, cover letters, or interview prep..."
                aria-label="Message AI Career Assistant"
                className="flex-1 px-4 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 rounded-lg transition-colors shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
