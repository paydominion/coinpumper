import { useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';

interface NavbarProps {
  onOpenAccess: (source?: string) => void;
  onReplayLoader?: () => void;
}

export function BrandMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#2563EB" />
      <path
        d="M8.5 21.5L13.75 12.5L17.5 16.75L23.5 9.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.25 9.5H23.5V13.75"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8.5" cy="21.5" r="2.1" fill="#34D399" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: 'Tools', href: '#tools' },
  { label: 'Pump Stack', href: '#explorer' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ onOpenAccess, onReplayLoader }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 h-14 w-full border-b border-ink/[0.08] bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-8">
          {/* Left: Brand */}
          <div className="flex flex-1 items-center gap-3">
            <a
              href="#top"
              className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
            >
              <BrandMark className="size-6" />
              <span className="font-display text-[17px] font-bold tracking-[-0.03em]">
                coinpumper
              </span>
            </a>

            {/* Subtle live pulse bars */}
            <div
              aria-hidden="true"
              className="hidden h-3.5 items-end gap-[2px] pl-1 sm:flex"
            >
              <span className="animate-eq h-full w-[2px] bg-pump/80" style={{ animationDelay: '0ms' }} />
              <span className="animate-eq h-full w-[2px] bg-pump-text/80" style={{ animationDelay: '220ms' }} />
              <span className="animate-eq h-full w-[2px] bg-gain/80" style={{ animationDelay: '440ms' }} />
            </div>
          </div>

          {/* Center: Clean Nav Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink/70 transition-colors hover:bg-ink/[0.06] hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex flex-1 items-center justify-end gap-2">
            {onReplayLoader && (
              <button
                type="button"
                onClick={onReplayLoader}
                title="Replay ignition loader"
                className="hidden size-8 cursor-pointer items-center justify-center rounded-full text-ink/45 transition-colors hover:bg-ink/[0.06] hover:text-ink lg:flex"
                aria-label="Replay ignition loader"
              >
                <RotateCcw className="size-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenAccess('Log in')}
              className="hidden cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink/70 transition-colors hover:bg-ink/[0.06] hover:text-ink lg:block"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => onOpenAccess('Header CTA')}
              className="cursor-pointer rounded-full bg-pump-btn px-4 py-1.5 text-[13px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover"
            >
              Start pumping
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex size-10 cursor-pointer touch-manipulation items-center justify-center rounded-full text-ink/75 hover:bg-ink/[0.06] lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-14 z-40 flex flex-col border-t border-ink/[0.08] bg-canvas px-6 py-6 lg:hidden">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-3 text-[15px] font-medium text-ink/80 hover:bg-panel"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-auto flex gap-2.5 border-t border-ink/[0.08] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAccess('Mobile Log in');
              }}
              className="flex-1 cursor-pointer rounded-full border border-ink/[0.14] py-2.5 text-[13px] font-medium text-ink/80"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAccess('Mobile CTA');
              }}
              className="flex-1 cursor-pointer rounded-full bg-pump-btn py-2.5 text-[13px] font-semibold text-pump-ink"
            >
              Start pumping
            </button>
          </div>
        </div>
      )}
    </>
  );
}
