import { useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';

interface SwitchTool {
  id: string;
  code: string;
  name: string;
  desc: string;
  boost: number;
  tag: string;
}

const SWITCH_TOOLS: SwitchTool[] = [
  {
    id: 'raid',
    code: 'CH-01',
    name: 'Auto Group Raiding',
    desc: 'Lock & sync 25 Telegram / Discord squads on every target link.',
    boost: 4.4,
    tag: '+150 hits/min',
  },
  {
    id: 'x',
    code: 'CH-02',
    name: 'Twitter / X Engagers',
    desc: 'Human-paced replies & quotes under viral Solana KOL threads.',
    boost: 5.2,
    tag: '+42K CT views',
  },
  {
    id: 'ai',
    code: 'CH-03',
    name: 'Hype AI Engine',
    desc: 'Fresh meme captions, threads, and non-repetitive raid scripts.',
    boost: 3.6,
    tag: '18 assets/click',
  },
  {
    id: 'ath',
    code: 'CH-04',
    name: 'ATH Curve Triggers',
    desc: 'Auto-escalate waves at 50%, 75%, and 95% straight into Raydium.',
    boost: 5.4,
    tag: 'Auto breakout',
  },
];

// Deterministic base heights for the 24-bar 2D spectrum graphic
const SPECTRUM_SHAPE = [
  16, 22, 18, 28, 34, 26, 40, 48, 38, 56, 62, 50, 68, 76, 64, 82, 88, 74, 92,
  86, 95, 90, 98, 100,
];

interface ToolExplorerProps {
  onOpenAccess: (source?: string) => void;
}

export function ToolExplorer({ onOpenAccess }: ToolExplorerProps) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    raid: true,
    x: true,
    ai: true,
    ath: true,
  });

  const toggle = (id: string) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeTools = SWITCH_TOOLS.filter((t) => enabled[t.id]);
  const count = activeTools.length;
  const totalMult =
    count === 0
      ? 1.0
      : Number(
          (
            1 +
            activeTools.reduce((sum, t) => sum + t.boost, 0) *
              (count === 4 ? 1.15 : 1)
          ).toFixed(1)
        );

  const modeLabel =
    count === 0
      ? 'SOLO LAUNCH (DEAD CHART)'
      : count === 1
        ? 'WARMING UP'
        : count === 2
          ? 'TRENDING MOMENTUM'
          : count === 3
            ? 'HIGH FOMO VELOCITY'
            : 'MAX OVERDRIVE · NEW ATH';

  const estTime =
    count === 0
      ? 'Stalls <18%'
      : count === 1
        ? '~3h 10m'
        : count === 2
          ? '~1h 25m'
          : count === 3
            ? '~52 min'
            : '~31 min';

  return (
    <section id="explorer" className="w-full border-b border-ink/[0.08]">
      <div className="mx-auto max-w-[1200px] sm:border-x sm:border-ink/[0.08]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-ink/[0.08] px-4 py-12 sm:px-12 sm:py-14 lg:flex-row lg:items-end lg:py-16">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-pump-text">
              Interactive Pump Console
            </span>
            <h2 className="font-title mt-2.5 max-w-[560px] text-[32px] text-ink sm:text-[48px]">
              Stack the tools. Feel the FOMO.
            </h2>
          </div>
          <p className="max-w-[360px] pb-1 text-[15px] leading-[1.6] text-ink/55 sm:text-[15.5px]">
            Flip the channels below to see why stacking all four engines turns a
            quiet mint into a runaway chart.
          </p>
        </div>

        {/* Interactive Hardware Board */}
        <div className="grid grid-cols-1 divide-y divide-ink/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left: 4 Tactile Hardware Toggle Switches */}
          <div className="divide-y divide-ink/[0.08] bg-canvas lg:col-span-6">
            {SWITCH_TOOLS.map((tool) => {
              const isOn = Boolean(enabled[tool.id]);
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => toggle(tool.id)}
                  className={`flex w-full cursor-pointer touch-manipulation items-center justify-between gap-3 px-4 py-4 text-left transition-colors sm:gap-4 sm:px-10 sm:py-5 ${
                    isOn ? 'bg-panel/80 hover:bg-panel' : 'bg-canvas opacity-65 hover:opacity-90'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono-tech text-[10.5px] text-ink/40">
                        {tool.code}
                      </span>
                      <span className="font-display text-[16px] font-semibold text-ink sm:text-[17px]">
                        {tool.name}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono-tech text-[10px] font-medium ${
                          isOn
                            ? 'bg-pump/15 text-pump-text'
                            : 'bg-well text-ink/45'
                        }`}
                      >
                        {tool.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-ink/55 sm:text-[13.5px]">{tool.desc}</p>
                  </div>

                  {/* Physical Pill Toggle Switch */}
                  <div
                    aria-hidden="true"
                    className={`relative flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-colors ${
                      isOn
                        ? 'border-pump bg-pump/20'
                        : 'border-ink/[0.14] bg-well'
                    }`}
                  >
                    <span
                      className={`size-5 rounded-full transition-transform duration-200 ${
                        isOn
                          ? 'translate-x-5 bg-pump'
                          : 'translate-x-0 bg-ink/40'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live 2D Spectrum & FOMO Overdrive Readout */}
          <div className="bg-halftone flex flex-col justify-between bg-panel p-4 sm:p-10 lg:col-span-6">
            <div className="rounded-xl border border-ink/[0.1] bg-card p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.08] pb-3.5 sm:pb-4">
                <div className="flex items-center gap-2">
                  <Flame
                    className={`size-4 shrink-0 ${
                      count === 4
                        ? 'text-amber'
                        : count > 0
                          ? 'text-pump'
                          : 'text-ink/30'
                    }`}
                  />
                  <span className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/80 sm:text-[11px] sm:tracking-[0.14em]">
                    {modeLabel}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-ink/45">
                  {count} / 4 ARMED
                </span>
              </div>

              {/* Big Multiplier + Est Graduation Time */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-ink/45 sm:text-[10.5px] sm:tracking-[0.14em]">
                    Hype Velocity
                  </div>
                  <div className="mt-1 font-display text-[36px] font-bold leading-none tracking-[-0.04em] text-ink sm:text-[54px]">
                    {totalMult.toFixed(1)}
                    <span className="text-pump-text">×</span>
                  </div>
                </div>
                <div className="border-l border-ink/[0.08] pl-3.5 sm:pl-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-ink/45 sm:text-[10.5px] sm:tracking-[0.14em]">
                    Est. Raydium Push
                  </div>
                  <div
                    className={`mt-1.5 font-display text-[21px] font-bold leading-tight tracking-[-0.03em] sm:mt-2 sm:text-[30px] ${
                      count === 4
                        ? 'text-gain'
                        : count === 0
                          ? 'text-ink/40'
                          : 'text-ink'
                    }`}
                  >
                    {estTime}
                  </div>
                </div>
              </div>

              {/* Custom 24-Bar 2D Halftone Momentum Visualizer */}
              <div className="mt-6 flex h-24 items-end gap-[3px] rounded-lg border border-ink/[0.07] bg-canvas px-2.5 pb-2.5 pt-3.5 sm:mt-7 sm:h-28 sm:gap-1.5 sm:px-3.5 sm:pb-3 sm:pt-4">
                {SPECTRUM_SHAPE.map((baseH, idx) => {
                  const scale = count === 0 ? 0.14 : 0.22 + (count / 4) * 0.78;
                  const heightPct = Math.max(8, Math.round(baseH * scale));
                  const isPeak = idx >= 19 && count >= 3;
                  return (
                    <div
                      key={idx}
                      className="flex h-full flex-1 flex-col justify-end"
                    >
                      <div
                        className={`w-full rounded-t-[2px] transition-all duration-300 ${
                          count === 0
                            ? 'bg-ink/15'
                            : isPeak
                              ? 'bg-gain'
                              : 'bg-pump'
                        }`}
                        style={{
                          height: `${heightPct}%`,
                          opacity: count === 0 ? 0.5 : 0.45 + (idx / 24) * 0.55,
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Action row */}
              <div className="mt-5 flex flex-col items-stretch justify-between gap-3 sm:mt-6 sm:flex-row sm:items-center">
                <span className="font-mono-tech text-[11px] text-ink/50">
                  {count === 4
                    ? 'Full stack armed — maximum FOMO & buy pressure.'
                    : 'Toggle all 4 tools ON for peak launch velocity.'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenAccess(`Pump Stack (${count}/4 tools armed)`)
                  }
                  className="inline-flex h-11 w-full shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full bg-pump-btn px-5 text-[13.5px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover sm:h-10 sm:w-auto sm:text-[13px]"
                >
                  Deploy stack
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
