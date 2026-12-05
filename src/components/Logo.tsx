import Link from "next/link";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bbm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" /><stop offset=".6" stopColor="#22d3ee" /><stop offset="1" stopColor="#d4ff3a" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#0c0c13" stroke="url(#bbm-g)" strokeWidth="1.5" />
      <path d="M9 9h6.5a3.5 3.5 0 0 1 0 7H9V9Zm0 7h7.5a3.5 3.5 0 0 1 0 7H9v-7Z" fill="none" stroke="url(#bbm-g)" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="23.5" cy="9.5" r="2" fill="#d4ff3a" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-white" aria-label="BuiltByMinds home">
      <LogoMark />
      <span className="text-[1.05rem]">Built<span className="text-mist">By</span>Minds</span>
    </Link>
  );
}
