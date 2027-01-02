export interface ProgressRingProps {
  percent: number
  size?: number
  strokeWidth?: number
  label?: string
  ariaLabel?: string
}

export default function ProgressRing(props: ProgressRingProps) {
  const { percent, size = 88, strokeWidth = 10, label, ariaLabel } = props

  const clamped = Math.min(100, Math.max(0, percent))
  const a11yLabel = ariaLabel || label || 'Progress'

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
      aria-label={a11yLabel}
      focusable="false"
    >
      <title>{a11yLabel}</title>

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

      {label ? (
        <text
          className="progress-ring__label"
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {label}
        </text>
      ) : null}
    </svg>
  )
}
