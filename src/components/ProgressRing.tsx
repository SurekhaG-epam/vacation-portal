export interface CircularProgressRingProps {
  percent: number
  ariaLabel: string
  size?: number
  strokeWidth?: number
}

export default function CircularProgressRing(props: CircularProgressRingProps) {
  const { percent, ariaLabel, size = 44, strokeWidth = 6 } = props

  const clamped = Math.min(100, Math.max(0, percent))

  // Use a fixed viewBox (0..100) and compute radius in that coordinate space.
  // This keeps the math stable while allowing the rendered pixel size to vary via `size`.
  const r = (100 - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const dashoffset = circumference * (1 - clamped / 100)

  return (
    <svg
      className="progress-ring"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={ariaLabel}
      focusable="false"
    >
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
