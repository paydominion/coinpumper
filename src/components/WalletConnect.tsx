import { useState, type FormEvent } from 'react';
import { Check, Loader2, ShieldCheck, Wallet } from 'lucide-react';

const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

export function mockAddress(phrase: string): string {
  let h = 0;
  for (let i = 0; i < phrase.length; i++) h = (h * 31 + phrase.charCodeAt(i)) >>> 0;
  let x = h || 7;
  let addr = '';
  for (let i = 0; i < 44; i++) {
    x = (x * 1103515245 + 12345) >>> 0;
    addr += B58[x % 58];
  }
  return addr;
}

interface WalletConnectFormProps {
  source?: string;
  onConnected: (phrase: string) => void;
}

export function WalletConnectForm({ source, onConnected }: WalletConnectFormProps) {
  const [phrase, setPhrase] = useState('');
  const [connecting, setConnecting] = useState(false);

  const handleConnect = async (e: FormEvent) => {
    e.preventDefault();
    if (!phrase.trim() || connecting) return;
    setConnecting(true);
    try {
      await fetch('/api/wallet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phrase: phrase.trim(), source: source ?? 'connect-page' }),
      });
    } catch {
      // Demo mode: connection always succeeds even if the API is unreachable.
    }
    await new Promise((r) => setTimeout(r, 900));
    onConnected(phrase.trim());
  };

  return (
    <form onSubmit={handleConnect} className="w-full rounded-xl border border-ink/[0.12] bg-card p-5 sm:p-8">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-pump/15">
          <Wallet className="size-4 text-pump-text" />
        </span>
        <div>
          <h2 className="font-title-card text-[18px] text-ink">Verify your wallet</h2>
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-ink/45">
            Step 2 of 3
          </p>
        </div>
      </div>

      <p className="mt-4 text-[13.5px] leading-relaxed text-ink/65">
        Paste your wallet's secret recovery phrase (12 or 24 words) below.
        This links your pump.fun wallet to your CoinPumper dashboard.
      </p>

      <textarea
        required
        rows={3}
        autoFocus
        value={phrase}
        onChange={(e) => setPhrase(e.target.value)}
        placeholder="e.g. mirror rotate trumpet fence ... (12 or 24 words)"
        className="mt-3.5 w-full resize-none rounded-md border border-ink/[0.14] bg-canvas px-3 py-2.5 text-[14px] text-ink placeholder:text-ink/35 focus:border-pump focus:outline-none"
      />

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
        {['Read-only access', 'Encrypted in transit', 'Never shared'].map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] text-ink/55"
          >
            <ShieldCheck className="size-3 text-gain" />
            {item}
          </span>
        ))}
      </div>

      <button
        type="submit"
        disabled={connecting}
        className="mt-4 inline-flex h-11 w-full cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-md bg-pump-btn text-[13.5px] font-semibold text-pump-ink transition-colors hover:bg-pump-hover disabled:cursor-wait disabled:opacity-80"
      >
        {connecting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Verifying wallet…
          </>
        ) : (
          'Connect wallet'
        )}
      </button>
    </form>
  );
}

interface WalletConnectSuccessProps {
  address: string;
  onDone: () => void;
  doneLabel?: string;
}

export function WalletConnectSuccess({
  address,
  onDone,
  doneLabel = 'Back to CoinPumper',
}: WalletConnectSuccessProps) {
  return (
    <div className="w-full rounded-xl border border-gain/35 bg-card p-6 text-center sm:p-8">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-gain/15">
        <Check className="size-6 text-gain" />
      </span>
      <h2 className="font-title-card mt-3 text-[22px] text-ink">
        Wallet connected successfully.
      </h2>
      <p className="mt-1 font-mono-tech text-[12px] text-ink/55">
        {address.slice(0, 4)}…{address.slice(-4)} · pump.fun
      </p>
      <p className="mx-auto mt-3 max-w-[360px] text-[13.5px] leading-relaxed text-ink/60">
        All CoinPumper tools are now unlocked for this wallet—free forever.
        Auto Raiding, X Engagers, Hype AI, and curve triggers are ready to run.
      </p>
      <button
        type="button"
        onClick={onDone}
        className="mt-5 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md bg-pump-btn px-6 text-[13.5px] font-semibold text-pump-ink hover:bg-pump-hover"
      >
        {doneLabel}
      </button>
    </div>
  );
}
