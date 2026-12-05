import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  ShieldCheck,
  Wallet,
  Zap,
} from 'lucide-react';
import { BrandMark } from './Navbar';
import {
  WalletConnectForm,
  WalletConnectSuccess,
  mockAddress,
} from './WalletConnect';

interface ConnectPageProps {
  onBack: () => void;
}

const PERKS = [
  {
    icon: Gift,
    title: '100% free',
    desc: 'Every tool unlocked. No plans, no fees, no token cut.',
  },
  {
    icon: ShieldCheck,
    title: 'Read-only',
    desc: 'We never move funds or request transactions.',
  },
  {
    icon: Zap,
    title: 'Instant setup',
    desc: 'Link your wallet and launch your first raid in minutes.',
  },
];

const STEPS = ['Connect', 'Verify', 'Unlocked'];

export function ConnectPage({ onBack }: ConnectPageProps) {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      {/* Top bar */}
      <header className="sticky top-0 z-40 h-14 w-full border-b border-ink/[0.08] bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="flex cursor-pointer items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
          >
            <BrandMark className="size-6" />
            <span className="font-display text-[17px] font-bold tracking-[-0.03em]">
              coinpumper
            </span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/[0.14] px-3.5 py-1.5 text-[13px] font-medium text-ink/70 transition-colors hover:border-ink/30 hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Back to site
          </button>
        </div>
      </header>

      {/* Wizard body */}
      <main className="bg-halftone-mint flex flex-1 items-start justify-center px-4 py-12 sm:py-20">
        <div className="flex w-full max-w-[520px] flex-col items-center">
          {/* Step rail */}
          <div className="mb-8 flex w-full items-center gap-2">
            {STEPS.map((label, i) => {
              const n = i + 1;
              const state = step > n ? 'done' : step === n ? 'active' : 'todo';
              return (
                <div key={label} className="flex flex-1 flex-col gap-1.5">
                  <div
                    className={`h-1 rounded-full transition-colors ${
                      state === 'todo' ? 'bg-well' : 'bg-pump'
                    }`}
                  />
                  <span
                    className={`font-mono-tech text-[10.5px] uppercase tracking-[0.12em] ${
                      state === 'todo' ? 'text-ink/40' : 'text-pump-text'
                    }`}
                  >
                    {n}. {label}
                  </span>
                </div>
              );
            })}
          </div>

          {step === 1 && (
            <div className="animate-fade-in w-full rounded-xl border border-ink/[0.12] bg-card p-6 sm:p-8">
              <span className="inline-flex size-11 items-center justify-center rounded-lg bg-pump/15">
                <Wallet className="size-5 text-pump-text" />
              </span>
              <h1 className="font-title-card mt-4 text-[24px] leading-tight text-ink">
                Connect your pump.fun wallet
              </h1>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/60">
                Link your wallet once to unlock Auto Group Raiding, X Engagers,
                Hype AI, and curve triggers—free forever.
              </p>

              <div className="mt-5 flex flex-col gap-3.5 border-t border-ink/[0.08] pt-5">
                {PERKS.map((perk) => (
                  <div key={perk.title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-panel">
                      <perk.icon className="size-4 text-pump-text" />
                    </span>
                    <div>
                      <div className="text-[14px] font-semibold text-ink">
                        {perk.title}
                      </div>
                      <div className="text-[12.5px] text-ink/55">
                        {perk.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 rounded-lg border border-ink/[0.08] bg-panel px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink/55">
                Connecting only links your wallet to your CoinPumper dashboard.
                Your funds stay in your wallet at all times.
              </p>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-5 inline-flex h-11 w-full cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-md bg-pump-btn text-[13.5px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover"
              >
                Continue
                <ArrowRight className="size-4" />
              </button>

              <p className="mt-3 text-center font-mono-tech text-[10.5px] text-ink/45">
                Not affiliated with pump.fun · Demo connection
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in flex w-full justify-center">
              <WalletConnectForm
                source="Connect page"
                onConnected={(phrase) => {
                  setAddress(mockAddress(phrase));
                  setStep(3);
                }}
              />
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in flex w-full justify-center">
              <WalletConnectSuccess address={address} onDone={onBack} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
