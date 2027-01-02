export interface CircularProgressRingProps {
  /** Progress value from 0 to 100 */
  value: number
  /** Accessible label (include any context needed, e.g. "Upload progress") */
  label: string
  /** Size in pixels */
  size?: number
  /** Stroke width in pixels */
  strokeWidth?: number
  className?: string
}

export default function CircularProgressRing({
  value,
  label,
  size = 40,
  strokeWidth = 6,
  className,
}: CircularProgressRingProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDasharray = circumference
  const strokeDashoffset = circumference * (1 - clampedValue / 100)
  const center = size / 2

  return (
    <span className={['circular-progress', className].filter(Boolean).join(' ')}>
      <svg
        className="circular-progress__svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={label}
        focusable="false"
      >
        <circle
          className="circular-progress__track"
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
        />

        <circle
          className="circular-progress__indicator"
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>
    </span>
  )
}
