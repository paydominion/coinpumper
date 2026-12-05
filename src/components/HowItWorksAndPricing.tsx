import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BrandMark } from './Navbar';

interface HowItWorksAndPricingProps {
  onOpenAccess: (source?: string) => void;
  onReplayLoader?: () => void;
}

const PLANS = [
  {
    name: 'Single Launch',
    price: '0.8 SOL',
    period: '/ launch',
    desc: 'Everything you need to push one pump.fun coin.',
    featured: false,
    features: [
      'Auto Group Raiding (up to 3 groups)',
      'Hype AI memes, threads & raid scripts',
      'Bonding curve milestone alerts',
      'No wallet connection required',
    ],
  },
  {
    name: 'Creator Pro',
    price: '2.4 SOL',
    period: '/ month',
    desc: 'Full toolkit for creators launching coins regularly.',
    featured: true,
    features: [
      'Auto Group Raiding (up to 25 groups)',
      'Twitter / X Engagers under trending posts',
      'Unlimited Hype AI copy & meme packs',
      'Auto ATH & Raydium curve triggers',
    ],
  },
  {
    name: 'Launch Team',
    price: 'Custom',
    period: '/ team',
    desc: 'Dedicated raid & X capacity for multi-coin teams.',
    featured: false,
    features: [
      'Run multiple coin campaigns at once',
      'Dedicated X Engager velocity',
      'Custom Hype AI voice for your brand',
      'Direct Telegram onboarding support',
    ],
  },
];

export function HowItWorksAndPricing({
  onOpenAccess,
  onReplayLoader,
}: HowItWorksAndPricingProps) {
  const [handle, setHandle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!handle.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="w-full border-b border-ink/[0.08]">
        <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/[0.08] px-4 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:py-16">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-pump-text">
                Launch Passes
              </span>
              <h2 className="font-title mt-2.5 text-[32px] text-ink sm:text-[48px]">
                Simple pricing. Zero token cut.
              </h2>
            </div>
            <p className="max-w-[340px] pb-1 text-[15px] leading-[1.6] text-ink/55 sm:text-[15.5px]">
              Cheaper than one paid Telegram caller, and you keep 100% of your
              supply.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-ink/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between p-5 sm:p-10 ${
                  plan.featured
                    ? 'bg-diagonal-hatch border-t-2 border-t-pump bg-panel'
                    : 'bg-canvas'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-title-card text-[21px] text-ink">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-full bg-pump/15 px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold uppercase text-pump-text">
                        Best Value
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[14px] text-ink/55">{plan.desc}</p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-y border-ink/[0.07] py-5">
                    <span className="font-display text-[34px] font-bold tracking-[-0.03em] text-ink">
                      {plan.price}
                    </span>
                    <span className="font-mono-tech text-[12px] text-ink/45">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] text-ink/80"
                      >
                        <Check
                          className={`mt-0.5 size-4 shrink-0 ${
                            plan.featured ? 'text-gain' : 'text-ink/45'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAccess(`Plan: ${plan.name}`)}
                  className={`mt-8 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-[13.5px] font-medium transition-colors ${
                    plan.featured
                      ? 'bg-pump-btn font-semibold text-pump-ink hover:bg-pump-hover'
                      : 'border border-ink/[0.14] text-ink hover:border-ink/30 hover:bg-panel'
                  }`}
                >
                  Get started
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bold Halftone-Backed Final CTA */}
      <section className="relative w-full overflow-hidden border-b border-ink/[0.08] bg-panel">
        <div
          aria-hidden="true"
          className="bg-halftone-mint pointer-events-none absolute inset-0 opacity-60"
          style={{
            maskImage:
              'radial-gradient(ellipse 65% 75% at 50% 100%, black 15%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 65% 75% at 50% 100%, black 15%, transparent 75%)',
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-4 py-16 text-center sm:border-x sm:border-ink/[0.08] sm:px-12 sm:py-24">
          <h2 className="font-title-hero mx-auto max-w-[700px] text-[36px] text-ink sm:text-[62px]">
            Ready to send your next coin?
          </h2>
          <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.6] text-ink/60 sm:text-[16px]">
            Drop your X or Telegram handle to get early access before your next
            pump.fun launch.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-gain/40 bg-canvas px-5 py-3 text-[14px] text-ink">
              <Check className="size-4 text-gain" />
              Got it—we’ll DM{' '}
              <span className="font-mono-tech text-pump-text">{handle}</span> shortly.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-[440px] flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="text"
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@yourhandle (X or Telegram)"
                className="h-12 flex-1 rounded-full border border-ink/[0.16] bg-canvas px-5 text-[16px] text-ink placeholder:text-ink/40 focus:border-pump focus:outline-none sm:h-11 sm:text-[14px]"
              />
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-1.5 rounded-full bg-pump-btn px-6 text-[14px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover sm:h-11 sm:text-[13.5px]"
              >
                Get access
                <ArrowRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Editorial Footer + Oversized Brand Wordmark */}
      <footer className="w-full overflow-hidden bg-canvas">
        <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
          <div className="flex flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-12">
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-5" />
              <span className="font-display text-[15px] font-bold text-ink">
                coinpumper
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-ink/55">
              <a href="#tools" className="hover:text-ink">
                Tools
              </a>
              <a href="#explorer" className="hover:text-ink">
                Pump Stack
              </a>
              <a href="#pricing" className="hover:text-ink">
                Pricing
              </a>
              {onReplayLoader && (
                <button
                  type="button"
                  onClick={onReplayLoader}
                  className="cursor-pointer hover:text-pump-text"
                >
                  Replay Intro
                </button>
              )}
              <span className="font-mono-tech text-[11px] text-ink/35">
                Not affiliated with pump.fun
              </span>
            </div>
          </div>

          {/* Signature oversized display wordmark */}
          <div
            aria-hidden="true"
            className="select-none overflow-hidden border-t border-ink/[0.06] px-2 pt-3 text-center sm:px-4 sm:pt-4"
          >
            <div className="font-display text-[13.5vw] font-extrabold leading-[0.82] tracking-[-0.055em] text-ink/[0.06] sm:text-[138px] lg:text-[168px]">
              COINPUMPER
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
