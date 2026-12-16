import { useId } from 'react'
import { motion } from 'framer-motion'

export type MascotMood = 'happy' | 'cheer' | 'think' | 'wave' | 'sad' | 'sleep' | 'wink' | 'love'

/**
 * Lino — LingoUp's original star-sprite mascot.
 * A glossy violet creature with a little star antenna, big expressive eyes,
 * a warm orange beak, tiny wings and a belly badge shaped like an upward arrow.
 */
export function Mascot({ size = 120, mood = 'happy', float = true, className }: { size?: number; mood?: MascotMood; float?: boolean; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const body = `body-${uid}`, belly = `belly-${uid}`, glow = `glow-${uid}`, star = `star-${uid}`

  const eyes = () => {
    if (mood === 'sleep') return (
      <>
        <path d="M-44 -8 q11 10 22 0" stroke="#1B1435" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M22 -8 q11 10 22 0" stroke="#1B1435" strokeWidth="5" strokeLinecap="round" fill="none" />
      </>
    )
    if (mood === 'cheer') return (
      <>
        <path d="M-46 -4 q12 -18 24 0" stroke="#1B1435" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M22 -4 q12 -18 24 0" stroke="#1B1435" strokeWidth="6" strokeLinecap="round" fill="none" />
      </>
    )
    if (mood === 'wink') return (
      <>
        <Eye cx={-33} cy={-12} />
        <path d="M22 -10 q11 -12 22 0" stroke="#1B1435" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      </>
    )
    if (mood === 'think') return (
      <>
        <Eye cx={-33} cy={-14} look={3} />
        <Eye cx={33} cy={-14} look={3} />
      </>
    )
    if (mood === 'sad') return (
      <>
        <Eye cx={-33} cy={-10} look={0} />
        <Eye cx={33} cy={-10} look={0} />
        <path d="M-46 -24 q12 5 22 10 M46 -24 q-12 5 -22 10" stroke="#1B1435" strokeWidth="4" strokeLinecap="round" fill="none" />
      </>
    )
    return (
      <>
        <Eye cx={-33} cy={-12} />
        <Eye cx={33} cy={-12} />
      </>
    )
  }

  const mouth = () => {
    if (mood === 'cheer' || mood === 'love') return <path d="M-12 12 q12 20 24 0 q-12 6 -24 0z" fill="#FF8A3D" stroke="#1B1435" strokeWidth="3.5" strokeLinejoin="round" />
    if (mood === 'think') return <path d="M-5 16 h12" stroke="#1B1435" strokeWidth="4.5" strokeLinecap="round" />
    if (mood === 'sad') return <path d="M-9 22 q9 -9 18 0" stroke="#1B1435" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    if (mood === 'sleep') return <ellipse cx="0" cy="17" rx="5" ry="6" fill="#1B1435" opacity="0.85" />
    return <path d="M-9 14 q9 11 18 0" stroke="#1B1435" strokeWidth="4.5" strokeLinecap="round" fill="none" />
  }

  return (
    <motion.div
      className={className}
      style={{ width: size, height: size, display: 'inline-block', flexShrink: 0 }}
      animate={float ? { y: [0, -7, 0], rotate: mood === 'wave' ? [0, -2, 2, 0] : 0 } : undefined}
      transition={float ? { repeat: Infinity, duration: 3.6, ease: 'easeInOut' } : undefined}
      whileTap={{ scale: 0.94 }}
    >
      <svg width="100%" height="100%" viewBox="-120 -128 240 250" role="img" aria-label="لینو، دوست و راهنمای لینگوآپ">
        <defs>
          <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#A98BFF" />
            <stop offset="0.5" stopColor="#7C5CFF" />
            <stop offset="1" stopColor="#4E2FD9" />
          </linearGradient>
          <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#E6DEFF" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={star} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE27A" />
            <stop offset="1" stopColor="#FF9838" />
          </linearGradient>
          <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#9B7BFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#9B7BFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ambient glow */}
        <circle cx="0" cy="20" r="112" fill={`url(#${glow})`} />
        <ellipse cx="0" cy="108" rx="62" ry="10" fill="#1B1435" opacity="0.16" />

        {/* star antenna */}
        <motion.g animate={{ rotate: [0, 8, -6, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} style={{ transformOrigin: '0px -70px' }}>
          <path d="M0 -70 C0 -86 4 -92 10 -102" stroke="#6D4AFF" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M10 -122 l7.5 16 17.5 2.2 -12.8 12 3.2 17.4 -15.4 -8.6 -15.4 8.6 3.2 -17.4 -12.8 -12 17.5 -2.2z" fill={`url(#${star})`} stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        </motion.g>

        {/* wings */}
        <motion.path d="M-78 10 C-108 0 -116 26 -102 46 C-92 60 -76 58 -68 44z" fill="#5B3BE0" stroke="#3E22B8" strokeWidth="3"
          animate={{ rotate: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }} style={{ transformOrigin: '-72px 22px' }} />
        <motion.path d={mood === 'wave' ? 'M78 -8 C106 -34 120 -12 108 8 C98 24 82 24 72 16z' : 'M78 10 C108 0 116 26 102 46 C92 60 76 58 68 44z'} fill="#5B3BE0" stroke="#3E22B8" strokeWidth="3"
          animate={mood === 'wave' ? { rotate: [0, 14, -8, 0] } : { rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }} style={{ transformOrigin: '74px 20px' }} />

        {/* body */}
        <path d="M0 -78 C-56 -78 -88 -42 -88 8 C-88 62 -48 98 0 98 C48 98 88 62 88 8 C88 -42 56 -78 0 -78z" fill={`url(#${body})`} stroke="#3E22B8" strokeWidth="4" />
        {/* glossy highlight */}
        <path d="M-58 -48 C-36 -68 -2 -72 24 -64" stroke="#fff" strokeOpacity="0.45" strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="-64" cy="-28" r="6" fill="#fff" opacity="0.35" />

        {/* belly */}
        <ellipse cx="0" cy="48" rx="48" ry="38" fill={`url(#${belly})`} />
        {/* upward arrow badge on belly */}
        <g transform="translate(0 46)">
          <path d="M0 -20 L18 2 H8 V20 H-8 V2 H-18 Z" fill="#6D4AFF" />
          <circle cx="0" cy="0" r="27" fill="none" stroke="#6D4AFF" strokeOpacity="0.18" strokeWidth="4" />
        </g>

        {/* face patch */}
        <ellipse cx="0" cy="-12" rx="60" ry="46" fill="#fff" opacity="0.14" />
        {/* eyes */}
        <g>{eyes()}</g>

        {/* cheeks */}
        <ellipse cx="-58" cy="16" rx="13" ry="8" fill="#FF8A3D" opacity="0.55" />
        <ellipse cx="58" cy="16" rx="13" ry="8" fill="#FF8A3D" opacity="0.55" />

        {/* beak / mouth */}
        <g transform="translate(0 0)">{mouth()}</g>

        {/* mood accessories */}
        {mood === 'think' && (
          <g transform="translate(64 -76)">
            <circle cx="0" cy="0" r="17" fill="#fff" stroke="#6D4AFF" strokeWidth="3" />
            <circle cx="-5" cy="-2" r="3" fill="#6D4AFF" /><circle cx="5" cy="-2" r="3" fill="#6D4AFF" /><circle cx="0" cy="6" r="3" fill="#6D4AFF" />
          </g>
        )}
        {mood === 'sleep' && (
          <g fill="#9B7BFF" fontFamily="Inter Variable, sans-serif" fontWeight="800">
            <text x="52" y="-78" fontSize="20">z</text><text x="74" y="-96" fontSize="15">z</text>
          </g>
        )}
        {mood === 'love' && (
          <motion.path d="M72 -64 c-8 -12 -26 -4 -20 10 c4 10 20 20 20 20 s16 -10 20 -20 c6 -14 -12 -22 -20 -10z" fill="#FF5C7A"
            animate={{ scale: [1, 1.18, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} style={{ transformOrigin: '72px -52px' }} />
        )}
        {(mood === 'cheer' || mood === 'happy') && (
          <>
            <motion.path d="M-92 -58 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#FFE27A" animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }} transition={{ repeat: Infinity, duration: 2.2 }} style={{ transformOrigin: '-92px -58px' }} />
            <motion.path d="M88 -34 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#7DE3FF" animate={{ opacity: [1, 0.3, 1], scale: [1.1, 0.8, 1.1] }} transition={{ repeat: Infinity, duration: 2.6 }} style={{ transformOrigin: '88px -34px' }} />
          </>
        )}
      </svg>
    </motion.div>
  )
}

function Eye({ cx, cy, look = 0 }: { cx: number; cy: number; look?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="17" ry="19" fill="#fff" />
      <ellipse cx={cx + look} cy={cy + 2} rx="10.5" ry="12" fill="#1B1435" />
      <circle cx={cx + look - 4} cy={cy - 4} r="4" fill="#fff" />
      <circle cx={cx + look + 4} cy={cy + 7} r="2" fill="#fff" opacity="0.7" />
      <path d={`M${cx - 17} ${cy - 12} q10 -12 22 -9`} stroke="#1B1435" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  )
}
