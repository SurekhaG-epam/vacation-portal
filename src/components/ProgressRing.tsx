export interface ProgressRingProps {
  percent: number
  size?: number
  strokeWidth?: number
  ariaLabel: string
  className?: string
}

export default function ProgressRing(props: ProgressRingProps) {
  const { percent, size = 88, strokeWidth = 10, ariaLabel, className } = props

  const clamped = Math.min(100, Math.max(0, percent))

  // Use a fixed viewBox (0..100) and compute radius in that coordinate space.
  // This keeps the math stable while allowing the rendered pixel size to vary via `size`.
  const r = (100 - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const dashoffset = circumference * (1 - clamped / 100)

  const svgClassName = ['progress-ring', className].filter(Boolean).join(' ')

  return (
    <svg
      className={svgClassName}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={ariaLabel}
      focusable="false"
    >
      <title>{ariaLabel}</title>

      <circle
        className="progress-ring__track"
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />

      <circle
        className="progress-ring__progress"
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
        style={{
          strokeDasharray: circumference,
          strokeDashoffset: dashoffset,
        }}
      />
    </svg>
  )
}
