import type { SocialChannel } from '../config/socials';

export function SocialIcon({
  id,
  className = 'size-4',
}: {
  id: SocialChannel['id'];
  className?: string;
}) {
  if (id === 'pumpfun') {
    // Crisp 2D pump.fun capsule pill mark
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <g transform="rotate(-45 12 12)">
          <rect
            x="4"
            y="7.5"
            width="16"
            height="9"
            rx="4.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 7.5V16.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M8.5 7.5H12V16.5H8.5C6.01472 16.5 4 14.4853 4 12C4 9.51472 6.01472 7.5 8.5 7.5Z"
            fill="#34D399"
            fillOpacity="0.85"
          />
        </g>
      </svg>
    );
  }

  if (id === 'x') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  // Microsoft Teams mark
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="17.5" cy="6.5" r="2" fill="currentColor" fillOpacity="0.7" />
      <path
        d="M15.5 10H19.5C20.3284 10 21 10.6716 21 11.5V15C21 16.6569 19.6569 18 18 18H15.5V10Z"
        fill="currentColor"
        fillOpacity="0.45"
      />
      <circle cx="12.5" cy="5.5" r="2.5" fill="currentColor" />
      <rect x="3" y="8" width="11" height="11" rx="2" fill="#3B82F6" />
      <path
        d="M6.2 11.2H10.8M8.5 11.2V16.2"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
