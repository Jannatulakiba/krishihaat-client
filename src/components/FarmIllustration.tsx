// Original farm scene used on the 404 page — drawn in the KrishiHaat theme palette.
export default function FarmIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label="Illustration of a farm with a barn, fields and a rising sun"
      className={`w-full max-w-sm ${className}`}>
      <defs>
        <clipPath id="farm-frame"><rect width="320" height="200" rx="16" /></clipPath>
      </defs>
      <g clipPath="url(#farm-frame)">
        {/* sky */}
        <rect width="320" height="200" fill="#eef2e6" />
        {/* sun */}
        <circle cx="264" cy="50" r="26" fill="#f2b21b" />
        {/* clouds */}
        <ellipse cx="72" cy="52" rx="34" ry="13" fill="#fbfcf8" />
        <ellipse cx="98" cy="45" rx="20" ry="11" fill="#fbfcf8" />
        {/* birds */}
        <path d="M40 84 q6 -6 12 0 q6 -6 12 0" fill="none" stroke="#17261b" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        {/* far hills */}
        <path d="M0 122 C60 98 120 98 180 118 C230 134 280 112 320 120 L320 200 L0 200 Z" fill="#1f5c38" opacity="0.16" />
        {/* field */}
        <path d="M0 140 C80 128 180 150 320 136 L320 200 L0 200 Z" fill="#1f5c38" opacity="0.38" />
        {/* crop rows */}
        <path d="M0 156 C90 148 210 166 320 154" fill="none" stroke="#17261b" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
        <path d="M0 170 C90 162 210 180 320 168" fill="none" stroke="#17261b" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
        {/* barn */}
        <rect x="126" y="98" width="76" height="42" rx="2" fill="#a8324a" />
        <path d="M116 100 L164 72 L212 100 Z" fill="#17261b" />
        <rect x="152" y="118" width="24" height="22" rx="2" fill="#fbfcf8" />
        <circle cx="142" cy="110" r="6" fill="#f2b21b" />
        <circle cx="186" cy="110" r="6" fill="#f2b21b" />
        {/* foreground ground */}
        <path d="M0 178 C100 170 220 186 320 176 L320 200 L0 200 Z" fill="#1f5c38" opacity="0.65" />
        {/* fence */}
        <g fill="#fbfcf8">
          <rect x="0" y="160" width="320" height="5" />
          <rect x="0" y="174" width="320" height="5" />
          {[16, 76, 136, 196, 256, 310].map((x) => <rect key={x} x={x} y="152" width="6" height="34" rx="1" />)}
        </g>
      </g>
      <rect x="1" y="1" width="318" height="198" rx="15" fill="none" stroke="#d9e0cc" strokeWidth="2" />
    </svg>
  );
}
