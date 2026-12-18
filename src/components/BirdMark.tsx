/** LingoUp's bird mark — the same artwork used for the PWA and Android launcher icon. */
export function BirdMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}icons/bird-mark.png`}
      width={size}
      height={size}
      alt="لینگوآپ"
      className={className}
      style={{ width: size, height: size, objectFit: 'contain', display: 'block', borderRadius: size * 0.24 }}
    />
  )
}
