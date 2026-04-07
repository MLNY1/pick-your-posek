import { Rabbi } from '@/lib/rabbis';

export function RabbiAvatar({ style }: { style: Rabbi['avatarStyle'] }) {
  switch (style) {
    case 'black-hat':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
          {/* Face */}
          <circle cx="40" cy="48" r="18" fill="#f5d5b0" />
          {/* Long beard */}
          <ellipse cx="40" cy="62" rx="15" ry="12" fill="#c8bfa8" />
          {/* Payos left */}
          <path d="M23 54 Q18 62 20 70" stroke="#4a3728" strokeWidth="2.5" fill="none" />
          {/* Payos right */}
          <path d="M57 54 Q62 62 60 70" stroke="#4a3728" strokeWidth="2.5" fill="none" />
          {/* Black hat brim */}
          <ellipse cx="40" cy="33" rx="22" ry="5" fill="#1a1208" />
          {/* Hat body */}
          <rect x="25" y="10" width="30" height="24" rx="3" fill="#1a1208" />
          {/* Eyes */}
          <circle cx="34" cy="47" r="2" fill="#2d1810" />
          <circle cx="46" cy="47" r="2" fill="#2d1810" />
          {/* Glasses */}
          <circle cx="34" cy="47" r="5" fill="none" stroke="#2d1810" strokeWidth="1.5" />
          <circle cx="46" cy="47" r="5" fill="none" stroke="#2d1810" strokeWidth="1.5" />
          <line x1="39" y1="47" x2="41" y2="47" stroke="#2d1810" strokeWidth="1.5" />
          {/* Nose */}
          <ellipse cx="40" cy="51" rx="2" ry="2.5" fill="#e8c09a" />
          {/* Jacket */}
          <path d="M22 68 L25 80 L55 80 L58 68 Q40 72 22 68Z" fill="#2a2a2a" />
        </svg>
      );

    case 'velvet-kippah':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
          {/* Face */}
          <circle cx="40" cy="50" r="18" fill="#f5d5b0" />
          {/* Short beard */}
          <path d="M26 58 Q40 70 54 58 Q54 68 40 72 Q26 68 26 58Z" fill="#8b7355" />
          {/* Velvet kippah */}
          <path d="M22 38 Q22 20 40 18 Q58 20 58 38Z" fill="#1a3a6b" />
          {/* Eyes */}
          <circle cx="34" cy="49" r="2.5" fill="#2d1810" />
          <circle cx="46" cy="49" r="2.5" fill="#2d1810" />
          {/* Nose */}
          <ellipse cx="40" cy="53" rx="2" ry="2.5" fill="#e8c09a" />
          {/* Shirt + tie */}
          <path d="M22 68 L25 80 L55 80 L58 68 Q40 72 22 68Z" fill="#f0f0f0" />
          <polygon points="40,68 37,72 40,78 43,72" fill="#8b0000" />
        </svg>
      );

    case 'knit-kippah':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
          {/* Face */}
          <circle cx="40" cy="50" r="18" fill="#f5d5b0" />
          {/* Light stubble */}
          <path d="M28 60 Q40 68 52 60 Q52 67 40 70 Q28 67 28 60Z" fill="#d4b896" />
          {/* Knit kippah */}
          <path d="M24 40 Q24 22 40 20 Q56 22 56 40Z" fill="#2d7a2d" />
          {/* Kippah texture lines */}
          <path d="M24 40 Q32 32 40 31 Q48 32 56 40" stroke="#1a5a1a" strokeWidth="1" fill="none" />
          <path d="M26 36 Q33 29 40 28 Q47 29 54 36" stroke="#1a5a1a" strokeWidth="1" fill="none" />
          {/* Eyes */}
          <circle cx="34" cy="49" r="2.5" fill="#2d1810" />
          <circle cx="46" cy="49" r="2.5" fill="#2d1810" />
          {/* Nose */}
          <ellipse cx="40" cy="53" rx="2" ry="2.5" fill="#e8c09a" />
          {/* Smile */}
          <path d="M34 57 Q40 62 46 57" stroke="#c09070" strokeWidth="1.5" fill="none" />
          {/* Collared shirt */}
          <path d="M22 68 L25 80 L55 80 L58 68 Q40 73 22 68Z" fill="#3a5a9a" />
          <path d="M36 68 L40 72 L44 68" stroke="white" strokeWidth="1" fill="none" />
        </svg>
      );

    case 'female-kippah':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
          {/* Face */}
          <circle cx="40" cy="50" r="18" fill="#f5d5b0" />
          {/* Hair */}
          <path d="M22 50 Q20 38 40 33 Q60 38 58 50 Q55 38 40 36 Q25 38 22 50Z" fill="#4a2c17" />
          {/* Small kippah */}
          <ellipse cx="40" cy="36" rx="10" ry="5" fill="#8b4513" />
          {/* Eyes with lashes */}
          <circle cx="34" cy="49" r="2.5" fill="#2d1810" />
          <circle cx="46" cy="49" r="2.5" fill="#2d1810" />
          <line x1="31" y1="46" x2="37" y2="46" stroke="#1a1208" strokeWidth="1" />
          <line x1="43" y1="46" x2="49" y2="46" stroke="#1a1208" strokeWidth="1" />
          {/* Nose */}
          <ellipse cx="40" cy="53" rx="2" ry="2.5" fill="#e8c09a" />
          {/* Smile */}
          <path d="M34 58 Q40 63 46 58" stroke="#c09070" strokeWidth="1.5" fill="none" />
          {/* Tallit hint */}
          <path d="M22 68 L22 80 L58 80 L58 68 Q40 74 22 68Z" fill="#f0f0f8" />
          <line x1="25" y1="68" x2="25" y2="80" stroke="#1a3a6b" strokeWidth="2" />
          <line x1="55" y1="68" x2="55" y2="80" stroke="#1a3a6b" strokeWidth="2" />
        </svg>
      );

    case 'bare-head-tallit':
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto" aria-hidden="true">
          {/* Face */}
          <circle cx="40" cy="48" r="18" fill="#f5d5b0" />
          {/* No kippah, clean-shaven */}
          {/* Hair */}
          <path d="M22 40 Q22 28 40 26 Q58 28 58 40 Q55 30 40 29 Q25 30 22 40Z" fill="#6b4c2a" />
          {/* Eyes */}
          <circle cx="34" cy="47" r="2.5" fill="#2d1810" />
          <circle cx="46" cy="47" r="2.5" fill="#2d1810" />
          {/* Nose */}
          <ellipse cx="40" cy="51" rx="2" ry="2.5" fill="#e8c09a" />
          {/* Warm smile */}
          <path d="M33 56 Q40 62 47 56" stroke="#c09070" strokeWidth="1.5" fill="none" />
          {/* Tallit with blue stripes */}
          <path d="M20 66 L20 80 L60 80 L60 66 Q40 72 20 66Z" fill="#f0f0f0" />
          <line x1="26" y1="66" x2="26" y2="80" stroke="#1a3a9a" strokeWidth="3" />
          <line x1="34" y1="66" x2="34" y2="80" stroke="#1a3a9a" strokeWidth="3" />
          <line x1="46" y1="66" x2="46" y2="80" stroke="#1a3a9a" strokeWidth="3" />
          <line x1="54" y1="66" x2="54" y2="80" stroke="#1a3a9a" strokeWidth="3" />
        </svg>
      );
  }
}
