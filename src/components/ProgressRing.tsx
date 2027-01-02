export interface CircularProgressRingProps {
  label: string
  percentage: number
  size?: number
  strokeWidth?: number
  className?: string
}

export default function CircularProgressRing(
  props: CircularProgressRingProps,
) {
  const {
    label,
    percentage,
    size = 88,
    strokeWidth = 9,
    className,
  } = props

  const pct = Math.min(100, Math.max(0, percentage))

  const r = (100 - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const dashoffset = circumference * (1 - pct / 100)

  return (
    <svg
      className={`cpr ${className ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <title>{label}</title>

      <circle
        className="cpr__track"
        cx="50"
        cy="50"
        r={r}
        fill="none"
        strokeWidth={strokeWidth}
      />

      <circle
        className="cpr__progress"
        cx="50"
        cy="50"
        r={r}
        fill="none"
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
