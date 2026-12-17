/** The LingoUp bird — a compact mark for in-app branding (the full icon lives in public/icons). */
export function BirdMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="60 60 420 400" className={className} role="img" aria-label="لینگوآپ">
      <defs>
        <linearGradient id="birdBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E9DEFF" />
        </linearGradient>
        <linearGradient id="birdWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C4A8FF" /><stop offset="1" stopColor="#8B63E8" />
        </linearGradient>
      </defs>
      <path d="M148 330 L92 366 L142 376 L104 418 L174 392 Z" fill="url(#birdWing)" />
      <path d="M170 250 C188 174 254 128 326 146 C392 162 424 218 406 282 C388 346 322 382 256 366 C202 353 158 312 170 250 Z" fill="url(#birdBody)" />
      <path d="M300 148 C296 118 316 92 344 84 C334 108 340 130 356 144 Z" fill="#FFFFFF" />
      <path d="M230 258 C246 216 296 200 336 222 C360 236 366 270 348 296 C324 330 272 334 240 310 C226 299 222 278 230 258 Z" fill="url(#birdWing)" />
      <path d="M252 274 C270 252 298 248 320 262" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".55" />
      <path d="M398 222 L462 238 L400 262 Z" fill="#FF9838" />
      <circle cx="356" cy="212" r="13" fill="#2A1A52" />
      <circle cx="360" cy="208" r="4.5" fill="#FFFFFF" />
      <path d="M244 372 l-6 36 M272 380 l2 32 M236 408 h24 M262 412 h24" stroke="#FF9838" strokeWidth="10" strokeLinecap="round" fill="none" />
    </svg>
  )
}
