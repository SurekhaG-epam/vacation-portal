export interface CircularProgressRingProps {
  percentage: number
  label: string
  size?: number
  strokeWidth?: number
  className?: string
}

export default function CircularProgressRing({
  percentage,
  label,
  size = 88,
  strokeWidth = 9,
  className,
}: CircularProgressRingProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage))

  const radius = 45
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference * (1 - clampedPercentage / 100)

  return (
    <svg
      className={['cpr', className].filter(Boolean).join(' ')}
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
        r={radius}
        fill="none"
        strokeWidth={strokeWidth}
      />

      <circle
        className="cpr__progress"
        cx="50"
        cy="50"
        r={radius}
        fill="none"
        strokeWidth={strokeWidth}
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
    </svg>
  )
}