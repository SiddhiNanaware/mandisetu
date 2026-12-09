import React from 'react';

export function MandiSetuLogo({ size = 38, light = false }) {
  const primary = light ? '#FAF8F3' : '#143D2B';
  const accent = '#D49B1A';
  const leaf = light ? '#7DD3A8' : '#2D7A56';

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="12" fill={light ? 'rgba(255,255,255,0.12)' : '#E6F3EC'} stroke={light ? 'rgba(255,255,255,0.22)' : '#BFE0CE'} strokeWidth="1.5" />
      {/* Bridge Arch (Setu) */}
      <path d="M9 32C13.5 23 34.5 23 39 32" stroke={primary} strokeWidth="3" strokeLinecap="round" />
      <path d="M9 35H39" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      {/* Growing Leaf / Grain */}
      <path d="M24 25V12" stroke={leaf} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 19C24 14 29 11 33 11C33 16 29 19 24 19Z" fill={leaf} />
      <path d="M24 22C24 17 19 14 15 14C15 19 19 22 24 22Z" fill={accent} />
    </svg>
  );
}

export function IndianAgricultureIllustration() {
  return (
    <svg viewBox="0 0 540 340" fill="none" className="w-full" style={{ width: '100%', height: 'auto', borderRadius: '18px' }} aria-label="Illustration of Indian agriculture market connectivity">
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF7E7" />
          <stop offset="100%" stopColor="#E6F3EC" />
        </linearGradient>
        <linearGradient id="hillGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2D7A56" />
          <stop offset="100%" stopColor="#143D2B" />
        </linearGradient>
      </defs>
      <rect width="540" height="340" rx="20" fill="url(#skyGrad)" />
      {/* Sun */}
      <circle cx="448" cy="74" r="36" fill="#F6D57A" opacity="0.85" />
      <circle cx="448" cy="74" r="52" fill="#F6D57A" opacity="0.22" />

      {/* Rolling terraced fields */}
      <path d="M0 225 Q130 180 280 215 T540 195 L540 340 L0 340 Z" fill="#BCE0CD" />
      <path d="M0 250 Q160 215 330 245 T540 230 L540 340 L0 340 Z" fill="url(#hillGrad)" />
      <path d="M0 285 Q180 260 360 282 T540 272 L540 340 L0 340 Z" fill="#0F3122" />

      {/* Crop rows */}
      <g stroke="#7DD3A8" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <path d="M40 296 Q110 285 180 296" />
        <path d="M55 314 Q130 302 205 314" />
        <path d="M320 300 Q400 288 490 300" />
        <path d="M340 318 Q420 306 505 318" />
      </g>

      {/* Stylized Mandi / FPO Collection Hub */}
      <g transform="translate(335, 138)">
        <rect x="0" y="34" width="130" height="66" rx="8" fill="#FAF8F3" stroke="#143D2B" strokeWidth="2" />
        <path d="M-8 36 L65 4 L138 36 Z" fill="#D49B1A" stroke="#143D2B" strokeWidth="2" strokeLinejoin="round" />
        <rect x="20" y="54" width="34" height="46" rx="4" fill="#1B4D36" />
        <rect x="68" y="52" width="44" height="26" rx="4" fill="#E6F3EC" stroke="#2D7A56" strokeWidth="1.5" />
        <text x="65" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="#143D2B">FPO HUB</text>
      </g>

      {/* Transport Truck connecting Farm to Mandi */}
      <g transform="translate(155, 198)">
        <rect x="0" y="10" width="76" height="36" rx="6" fill="#FAF8F3" stroke="#143D2B" strokeWidth="2" />
        <path d="M76 20 H102 L110 32 V46 H76 V20 Z" fill="#D49B1A" stroke="#143D2B" strokeWidth="2" strokeLinejoin="round" />
        <rect x="82" y="24" width="16" height="10" rx="2" fill="#E6F3EC" />
        <circle cx="22" cy="48" r="8" fill="#143D2B" />
        <circle cx="22" cy="48" r="3.5" fill="#FAF8F3" />
        <circle cx="92" cy="48" r="8" fill="#143D2B" />
        <circle cx="92" cy="48" r="3.5" fill="#FAF8F3" />
        <rect x="10" y="18" width="54" height="6" rx="3" fill="#2D7A56" />
        <rect x="10" y="29" width="38" height="5" rx="2.5" fill="#BCE0CD" />
      </g>

      {/* Farmer silhouette with produce crate */}
      <g transform="translate(64, 178)">
        <circle cx="26" cy="20" r="11" fill="#143D2B" />
        <path d="M12 18 Q26 6 40 18" stroke="#D49B1A" strokeWidth="4" strokeLinecap="round" />
        <path d="M12 36 C12 30 40 30 40 36 L44 68 H8 L12 36 Z" fill="#2D7A56" />
        <rect x="46" y="48" width="32" height="22" rx="4" fill="#D49B1A" stroke="#143D2B" strokeWidth="1.5" />
        <circle cx="56" cy="45" r="5" fill="#B84A39" />
        <circle cx="67" cy="45" r="5" fill="#C95F4D" />
      </g>

      {/* Connecting Data Arc */}
      <path d="M105 168 Q245 78 395 130" stroke="#D49B1A" strokeWidth="2.5" strokeDasharray="6 6" fill="none" />
      <circle cx="248" cy="108" r="18" fill="#143D2B" />
      <text x="248" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FAF8F3">₹</text>
    </svg>
  );
}
