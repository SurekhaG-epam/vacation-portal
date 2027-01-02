import React from 'react'

export interface CircularProgressRingProps {
  /** Accessible label describing what this progress represents. */
  label: string
  /** Progress percentage from 0 to 100. */
  percentage: number
  size?: number
  strokeWidth?: number
  trackColor?: string
  progressColor?: string
  className?: string
}

export default function CircularProgressRing({
  label,
  percentage,
  size = 88,
  strokeWidth = 10,
  trackColor = '#e5e7eb',
  progressColor = '#111827',
  className,
}: CircularProgressRingProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage))

  const center = size / 2
  const radius = Math.max(0, (size - strokeWidth) / 2)
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - clampedPercentage / 100)

  return (
    <svg
      role="img"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={['cpr', className].filter(Boolean).join(' ')}
      style={{ display: 'block' }}
    >
      <title>{label}</title>

      {/* Track */}
      <circle
        className="cpr__track"
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />

      {/* Progress */}
      <circle
        className="cpr__progress"
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={progressColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        transform={`rotate(-90 ${center} ${center})`}
      />
    </svg>
  )
}