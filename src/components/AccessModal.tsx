import { useState, useEffect, type FormEvent } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { BrandMark } from './Navbar';

interface AccessModalProps {
  open: boolean;
  source?: string;
  onClose: () => void;
}

export function AccessModal({ open, source, onClose }: AccessModalProps) {
  const [contact, setContact] = useState('');
  const [ticker, setTicker] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>([
    'Auto Group Raiding',
    'X Engagers',
    'Hype AI',
  ]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [open, onClose]);

  if (!open) return null;

  const toggleTool = (tool: string) => {
    setSelectedTools((prev) =>
      prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setContact('');
    setTicker('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="animate-fade-in relative max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-lg border border-ink/[0.14] bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink/[0.08] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <BrandMark className="size-5" />
            <span className="font-display text-[14px] font-bold tracking-[-0.02em] text-ink">
              Request Access
            </span>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="flex size-7 cursor-pointer items-center justify-center rounded text-ink/50 hover:bg-well hover:text-ink"
            aria-label="Close modal"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="py-4">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[12px] text-gain">
                <Check className="size-4" />
                Request logged
              </div>
              <h3
                id="access-modal-title"
                className="font-title-card mt-2 text-[20px] text-ink"
              >
                You’re on the early-access list.
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink/60">
                Reserved for{' '}
                <span className="font-mono-tech text-ink">{contact}</span>
                {ticker ? ` (${ticker})` : ''}. We’ll message your invite code
                before the next onboarding batch closes.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-5 inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-pump-btn px-5 text-[13px] font-semibold text-pump-ink hover:bg-pump-hover"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3
                  id="access-modal-title"
                  className="font-title-card text-[20px] text-ink"
                >
                  Reserve your launch pass.
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
                  We onboard pump.fun creators in weekly batches.
                  {source ? (
                    <span className="ml-1 font-mono-tech text-[11px] text-ink/40">
                      ({source})
                    </span>
                  ) : null}
                </p>
              </div>

              <div>
                <label className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-ink/50">
                  Telegram or X Handle *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="@yourhandle"
                  className="mt-1.5 h-11 w-full rounded-md border border-ink/[0.14] bg-canvas px-3 text-[16px] text-ink placeholder:text-ink/35 focus:border-pump focus:outline-none sm:h-9 sm:text-[13.5px]"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-ink/50">
                  Upcoming Ticker or CA (Optional)
                </label>
                <input
                  type="text"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  placeholder="$TICKER or pump.fun link"
                  className="mt-1.5 h-11 w-full rounded-md border border-ink/[0.14] bg-canvas px-3 text-[16px] text-ink placeholder:text-ink/35 focus:border-pump focus:outline-none sm:h-9 sm:text-[13.5px]"
                />
              </div>

              <div>
                <span className="block font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-ink/50">
                  Tools Needed
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    'Auto Group Raiding',
                    'X Engagers',
                    'Hype AI',
                    'Curve Triggers',
                  ].map((tool) => {
                    const active = selectedTools.includes(tool);
                    return (
                      <button
                        key={tool}
                        type="button"
                        onClick={() => toggleTool(tool)}
                        className={`cursor-pointer rounded border px-2.5 py-1 text-[12px] transition-colors ${
                          active
                            ? 'border-pump/60 bg-pump/15 text-pump-text'
                            : 'border-ink/[0.1] bg-canvas text-ink/55 hover:text-ink'
                        }`}
                      >
                        {tool}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-pump-btn text-[13.5px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover"
              >
                Request Invite
                <ArrowRight className="size-4" />
              </button>

              <p className="text-center font-mono-tech text-[10.5px] text-ink/45">
                Public CA only · No wallet connection required
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
