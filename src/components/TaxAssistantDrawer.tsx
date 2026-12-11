import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Send, Sparkles, X} from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_QUESTIONS = [
  'Why was so much federal income tax deducted from my paycheck?',
  'How do 15.3% Self-Employment tax and Schedule C expenses work on a 1099-NEC?',
  'Why is W-2 Box 1 lower than Box 3 and Box 5?',
  'What is the $2,100 threshold and 24% backup withholding on 2027 Form 1099-NEC?',
];

export function TaxAssistantDrawer({
  isOpen,
  onClose,
  contextLabel,
  contextPayload,
  prefillPrompt,
  onClearPrefill,
}: {
  isOpen: boolean;
  onClose: () => void;
  contextLabel: string;
  contextPayload: {
    activeView: string;
    selectedFieldSummary?: string;
    simulatorSummary?: string;
  };
  prefillPrompt?: string | null;
  onClearPrefill?: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Ask any question about IRS Form W-2, Form 1099-NEC, Form W-4, or how Publication 15-T calculates your taxes. I can see the form or simulation you currently have open.',
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefillPrompt && isOpen) {
      setDraft(prefillPrompt);
      onClearPrefill?.();
    }
  }, [isOpen, onClearPrefill, prefillPrompt]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({behavior: prefersReducedMotion ? 'auto' : 'smooth'});
  }, [messages, isLoading, prefersReducedMotion]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setDraft('');
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({role: m.role, text: m.text})),
          context: contextPayload,
        }),
      });

      const data = (await response.json()) as {reply?: string; error?: string};

      if (!response.ok || !data.reply) {
        setErrorMsg(data.error ?? 'Something went wrong reaching the assistant.');
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setErrorMsg('Network error while contacting the assistant. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0}}
          animate={{opacity: 1}}
          exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0}}
          transition={{duration: 0.15}}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/35"
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="BOTTOMLINE Tax & Document Assistant"
            initial={prefersReducedMotion ? {x: 0} : {x: 36}}
            animate={{x: 0}}
            exit={prefersReducedMotion ? {x: 0} : {x: 36}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="flex h-full w-full max-w-md flex-col border-l border-slate-300 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-medium text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>BOTTOMLINE Guide</span>
                </div>
                <h2 className="mt-0.5 font-display text-lg font-bold text-slate-950">
                  Ask a Question
                </h2>
                <p className="mt-0.5 truncate text-[11.5px] text-slate-500">
                  Context: {contextLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close assistant"
                className="border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Conversation History */}
            <div className="thin-scroll flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={[
                    'flex flex-col',
                    msg.role === 'user' ? 'items-end' : 'items-start',
                  ].join(' ')}
                >
                  <span className="mb-1 text-[10.5px] font-medium text-slate-400">
                    {msg.role === 'user' ? 'You' : 'Guide'}
                  </span>
                  <div
                    className={[
                      'max-w-[90%] whitespace-pre-wrap px-3.5 py-2.5 text-[13.5px] leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-slate-950 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-800',
                    ].join(' ')}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="space-y-1.5 pt-2">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Common questions
                  </p>
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="block w-full border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition-colors hover:border-blue-700 hover:bg-blue-50/50 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex items-start">
                  <div className="border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-500">
                    Thinking through 2027 IRS rules...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(draft);
              }}
              className="border-t border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-end gap-2">
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void sendMessage(draft);
                    }
                  }}
                  placeholder="Ask about your W-2, 1099-NEC, W-4 setup, or Pub 15-T..."
                  aria-label="Ask a tax or document question"
                  className="flex-1 resize-none border border-slate-300 bg-white px-3 py-2 text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !draft.trim()}
                  aria-label="Send message"
                  className="inline-flex h-10 items-center justify-center bg-blue-700 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-[10.5px] text-slate-500">
                Educational guidance based on 2027 IRS publications, not personalized tax advice.
              </p>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
