import { ArrowRight, ArrowUpRight, Check, Wallet } from 'lucide-react';
import { BrandMark } from './Navbar';
import { SOCIAL_LINKS } from '../config/socials';
import { UTILITY_COIN } from '../config/utilityCoin';
import { SocialIcon } from './SocialIcons';

interface HowItWorksProps {
  onOpenAccess: (source?: string) => void;
  onReplayLoader?: () => void;
}

export function HowItWorks({ onOpenAccess, onReplayLoader }: HowItWorksProps) {
  return (
    <>
      {/* Connect Wallet (replaces pricing) */}
      <section id="connect" className="w-full border-b border-ink/[0.08]">
        <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/[0.08] px-4 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:py-16">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-pump-text">
                Free Forever
              </span>
              <h2 className="font-title mt-2.5 text-[32px] text-ink sm:text-[48px]">
                Connect once. Everything free.
              </h2>
            </div>
            <p className="max-w-[340px] pb-1 text-[15px] leading-[1.6] text-ink/55 sm:text-[15.5px]">
              Link your pump.fun wallet and unlock every tool instantly—no
              fees, no plans, no token cut.
            </p>
          </div>

          <div className="px-4 py-10 sm:px-12 sm:py-14">
            <div className="mx-auto max-w-[760px] rounded-xl border border-ink/[0.12] bg-card p-5 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-pump/15">
                      <Wallet className="size-4 text-pump-text" />
                    </span>
                    <div>
                      <h3 className="font-title-card text-[18px] text-ink">
                        Connect your pump.fun wallet
                      </h3>
                      <p className="font-mono-tech text-[11px] text-ink/45">
                        100% FREE · ALL TOOLS UNLOCKED
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink/60">
                    Link your wallet once to unlock Auto Raiding, X Engagers,
                    Hype AI, and curve triggers—no fees, ever.
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-[10.5px] text-ink/50">
                    {['Read-only', 'No signup', 'Takes 30 seconds'].map((item) => (
                      <span key={item} className="inline-flex items-center gap-1">
                        <Check className="size-3 text-gain" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAccess('Connect section')}
                  className="inline-flex h-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-md bg-pump-btn px-6 text-[13.5px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover"
                >
                  Connect wallet
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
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
            Connect your pump.fun wallet and put every CoinPumper tool to work
            before your next launch—completely free.
          </p>

          <button
            type="button"
            onClick={() => onOpenAccess('Final CTA')}
            className="mt-8 inline-flex h-12 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full bg-pump-btn px-7 text-[14px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover sm:h-11 sm:text-[13.5px]"
          >
            <Check className="size-4" />
            Connect wallet — free
          </button>

          {/* Direct social channels right under CTA */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/[0.12] bg-canvas/85 px-3.5 py-1.5 text-[12.5px] font-medium text-ink/75 transition-colors hover:border-pump/55 hover:text-ink"
              >
                <SocialIcon id={s.id} className="size-3.5" />
                <span>{s.label}</span>
                <ArrowUpRight className="size-3 text-ink/40" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer + Social Channels + Oversized Brand Wordmark */}
      <footer className="w-full overflow-hidden bg-canvas">
        <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
          {/* Structured Footer Top: Brand + Navigation + Official Channels */}
          <div className="grid grid-cols-1 gap-8 px-4 py-10 sm:px-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <BrandMark className="size-6" />
                <span className="font-display text-[16px] font-bold text-ink">
                  coinpumper
                </span>
              </div>
              <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-ink/55">
                Auto group raiding, X engagers, and Hype AI built to help
                pump.fun creators reach new ATHs.
              </p>
              <a
                href="#token"
                className="mt-4 inline-flex items-center gap-2.5 rounded-lg border border-amber/25 bg-panel px-3 py-2 transition-colors hover:border-amber/55 hover:bg-card"
              >
                <img
                  src={UTILITY_COIN.logo}
                  alt={`${UTILITY_COIN.name} (${UTILITY_COIN.ticker})`}
                  className="size-7 shrink-0 rounded-full border border-amber/60 object-cover"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-semibold leading-tight text-ink">
                    <span>{UTILITY_COIN.name}</span>
                    <span className="font-mono-tech text-[10.5px] text-amber">
                      {UTILITY_COIN.ticker}
                    </span>
                  </div>
                  <div className="font-mono-tech text-[10.5px] text-ink/45">
                    Official utility coin · View live chart
                  </div>
                </div>
              </a>
            </div>

            <div className="lg:col-span-3">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-ink/45">
                Platform
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-ink/65 lg:flex-col lg:gap-y-2.5">
                <a href="#tools" className="hover:text-ink">
                  Tools
                </a>
                <a href="#token" className="hover:text-amber">
                  {UTILITY_COIN.ticker} Utility Coin
                </a>
                <a href="#explorer" className="hover:text-ink">
                  Pump Stack
                </a>
                <a href="#connect" className="hover:text-ink">
                  Connect Wallet
                </a>
                {onReplayLoader && (
                  <button
                    type="button"
                    onClick={onReplayLoader}
                    className="w-fit cursor-pointer text-left hover:text-pump-text"
                  >
                    Replay Intro
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-ink/45">
                Official Channels
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-lg border border-ink/[0.09] bg-panel px-3.5 py-2.5 transition-colors hover:border-pump/50 hover:bg-card"
                  >
                    <div className="flex items-center gap-2.5">
                      <SocialIcon id={s.id} className="size-4 text-ink/85" />
                      <div>
                        <div className="text-[13px] font-semibold leading-tight text-ink">
                          {s.label}
                        </div>
                        <div className="text-[11px] text-ink/45">
                          {s.description}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="size-3.5 shrink-0 text-ink/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pump-text" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Legal / Copyright Bar */}
          <div className="flex flex-col items-start justify-between gap-2 border-t border-ink/[0.06] px-4 py-4 text-[12px] text-ink/45 sm:flex-row sm:items-center sm:px-12">
            <span>© {new Date().getFullYear()} CoinPumper</span>
            <span className="font-mono-tech text-[11px] text-ink/35">
              Not affiliated with pump.fun · Community growth tools only
            </span>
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
