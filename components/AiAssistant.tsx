import React, { useState, useRef, useEffect } from 'react';
import { askAssistant } from '../services/geminiService';
import { PERSONAL_INFO } from '../constants';
import type { ChatMessage } from '../types';

const GREETING: ChatMessage = {
  role: 'assistant',
  text: "Hi! I'm Samrat's AI assistant. Ask me anything about his Laravel, React, or WordPress experience, live projects, or competitive programming!",
};

const QUICK_PROMPTS = [
  'What does Samrat specialize in?',
  'Tell me about Gari Becho & LenDen',
  'Which WordPress plugins has he built?',
  'What is his competitive programming record?',
];

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([GREETING]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const history = [...messages.slice(1), { role: 'user', text } as ChatMessage];
    setInput('');
    setMessages([GREETING, ...history]);
    setIsLoading(true);

    const response = await askAssistant(history);
    setMessages((prev) => [...prev, { role: 'assistant', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-md">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Ask about Samrat"
          className="rounded-2xl theme-card shadow-2xl overflow-hidden flex flex-col h-[460px] max-h-[calc(100vh-5rem)] border border-[#702fff]/35"
        >
          {/* Header with Samrat's avatar & online green dot */}
          <div className="px-4 py-3 border-b border-[var(--border-muted)] flex items-center justify-between bg-[var(--bg-raised)]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={PERSONAL_INFO.coverPhoto}
                  alt={PERSONAL_INFO.shortName}
                  className="w-9 h-9 rounded-full object-cover border border-[#702fff]/40"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-raised)]" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[var(--text-primary)] leading-tight">
                  Ask about Samrat
                </h3>
                <p className="text-[11px] text-[var(--text-muted)]">AI Career Assistant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} aria-live="polite" className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--bg-page)]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm whitespace-pre-wrap leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#702fff] text-white'
                      : 'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-muted)]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick Prompt Chips on initial state */}
            {messages.length === 1 && !isLoading && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-left text-[11px] px-3 py-1.5 rounded-full bg-[var(--bg-raised)] border border-[var(--border-muted)] text-[var(--text-primary)] hover:border-[#702fff] transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[var(--bg-card)] border border-[var(--border-muted)] px-3.5 py-2.5 rounded-2xl text-xs italic text-[var(--text-muted)]">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-[var(--border-muted)] bg-[var(--bg-raised)] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Ask about Samrat..."
              aria-label="Your question"
              maxLength={1000}
              autoFocus
              className="flex-1 min-w-0 bg-[var(--bg-card)] border border-[var(--border-muted)] rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[#702fff]"
            />
            <button
              type="button"
              onClick={() => sendMessage(input)}
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="px-3.5 py-2 rounded-xl bg-[#702fff] hover:bg-[#5e22e6] text-white text-sm font-semibold disabled:opacity-50 transition-colors"
            >
              ↗
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI assistant"
          className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-full shadow-2xl border border-[#702fff]/35 backdrop-blur-xl transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: 'rgba(22, 25, 31, 0.88)', color: '#e0e6ed' }}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" aria-hidden="true" />
            <span className="text-xs sm:text-sm text-slate-300 truncate">
              Ask about my experience, projects, or skills...
            </span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#702fff] text-white text-[11px] font-display font-semibold shrink-0">
            Ask AI
          </span>
        </button>
      )}
    </div>
  );
};

export default AiAssistant;
