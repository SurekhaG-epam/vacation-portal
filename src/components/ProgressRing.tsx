export interface CircularProgressRingProps {
  label: string
  progress: number
  size?: number
  strokeWidth?: number
}

export default function CircularProgressRing(props: CircularProgressRingProps) {
  const { label, progress, size = 88, strokeWidth = 9 } = props

  const clamped = Math.min(100, Math.max(0, progress))
  const r = (100 - strokeWidth) / 2
  const circumference = 2 * Math.PI * r
  const dashoffset = circumference * (1 - clamped / 100)

  return (
    <div className="progress-ring">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        role="img"
        aria-label={label}
        focusable="false"
      >
        <title>{label}</title>

        <circle
          className="progress-ring__track"
          cx="50"
          cy="50"
          r={r}
          fill="none"
          strokeWidth={strokeWidth}
        />

        <circle
          className="progress-ring__progress"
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
    </div>
  )
}
