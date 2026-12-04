import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Send, Sparkles, Trash2 } from 'lucide-react';
import type { ChatMessage } from '../types';

interface ChatbotViewProps {
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
}

const STARTER_PROMPTS = [
  'Should I choose MPC or a Polytechnic Diploma after 10th in Telangana?',
  'What career options exist after BiPC besides MBBS?',
  'How do I apply for Telangana ePASS scholarship after 10th?',
  'Can I study Law (CLAT) after taking CEC or HEC in Intermediate?',
];

function FormattedText({ text }: { text: string }) {
  const blocks = text.split('\n\n').filter((b) => b.trim().length > 0);
  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n');
        const isList = lines.every((l) => /^[-*•]\s+/.test(l.trim()) || /^\d+\.\s+/.test(l.trim()));
        if (isList) {
          return (
            <ul key={bIdx} className="list-disc space-y-1 pl-5">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderBoldInline(line.replace(/^([-*•]|\d+\.)\s+/, ''))}</li>
              ))}
            </ul>
          );
        }
        return <p key={bIdx}>{renderBoldInline(block)}</p>;
      })}
    </div>
  );
}

function renderBoldInline(line: string) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ChatbotView({ initialPrompt, onClearInitialPrompt }: ChatbotViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I am your CareerPath AI Guide. Ask me any question about streams after Class 10 (MPC, BiPC, MEC, CEC, HEC, Polytechnic, ITI), Telangana or national entrance exams, or scholarships in simple English.',
      sourceType: 'AI Career Guide',
    },
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = async (questionText: string, isRetry = false) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    setLastFailedPrompt(null);

    const nextHistory = isRetry
      ? messages
      : [
          ...messages,
          {
            id: `user-${Date.now()}`,
            role: 'user' as const,
            text: trimmed,
          },
        ];

    if (!isRetry) {
      setMessages(nextHistory);
      setInput('');
    }
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to get a response from the AI Career Guide.');
        setLastFailedPrompt(trimmed);
        return;
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          sourceType: data.sourceType || 'AI-Generated Guidance',
        },
      ]);
    } catch {
      setError('Network error while connecting to the AI Career Guide.');
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      const prompt = initialPrompt.trim();
      onClearInitialPrompt?.();
      void sendMessage(prompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    if (typeof endRef.current?.scrollIntoView === 'function') {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setError(null);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: 'Conversation cleared. Ask me anything about Class 10 pathways, colleges, entrance exams, or scholarships!',
        sourceType: 'AI Career Guide',
      },
    ]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
            <Sparkles className="h-4 w-4" />
            AI Career Chatbot · Practical Guidance in Simple English
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            Ask the AI Career Guide
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Responses are AI-generated guidance. Always double-check exact annual dates and fees on official portals.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          New Chat
        </button>
      </div>

      {/* Starter Prompt Buttons */}
      <div className="mb-5">
        <p className="mb-2 text-xs font-medium text-slate-500">Popular Class 10 student questions:</p>
        <div className="flex flex-wrap gap-2">
          {STARTER_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => void sendMessage(q)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 disabled:opacity-60 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-[460px] overflow-y-auto p-5 space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3.5 ${
                    isUser
                      ? 'bg-blue-700 text-white'
                      : 'border border-violet-200/80 bg-white text-slate-800'
                  }`}
                >
                  {!isUser && (
                    <p className="mb-1.5 text-[11px] font-semibold text-violet-700">
                      {msg.sourceType || 'AI-Generated Guidance'}
                    </p>
                  )}
                  {isUser ? (
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  ) : (
                    <FormattedText text={msg.text} />
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-violet-200 bg-white px-4 py-3 text-sm text-slate-600">
                <Loader2 className="h-4 w-4 animate-spin text-violet-700" />
                <span>Thinking through your options...</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 border-t border-red-200 bg-red-50 px-5 py-3 text-xs text-red-900"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
            {lastFailedPrompt && (
              <button
                type="button"
                disabled={loading}
                onClick={() => void sendMessage(lastFailedPrompt, true)}
                className="rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-900 hover:bg-red-100 cursor-pointer"
              >
                Retry
              </button>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <label htmlFor="chatInput" className="sr-only">
              Ask a career question
            </label>
            <input
              id="chatInput"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in simple English (e.g., What is the difference between MEC and CEC?)"
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Send</span>
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
