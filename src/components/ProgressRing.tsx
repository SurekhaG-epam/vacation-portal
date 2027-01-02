import React from 'react'

export interface CircularProgressRingProps {
  /** Accessible label describing what this progress represents. */
  label: string
  /** Progress percentage from 0 to 100. */
  value?: number
  size?: number
  strokeWidth?: number
  className?: string
}

export default function CircularProgressRing({
  label,
  value = 0,
  size = 88,
  strokeWidth = 9,
  className,
}: CircularProgressRingProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - clampedValue / 100)

  return (
    <svg
      role="img"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={['cpr', className].filter(Boolean).join(' ')}
    >
      <title>{label}</title>

      {/* Track */}
      <circle
        className="cpr__track"
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        strokeWidth={strokeWidth}
      />

      {/* Progress */}
      <circle
        className="cpr__progress"
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        transform={`rotate(-90 ${center} ${center})`}
      />

      {/* Center hole to create donut effect */}
      <circle className="cpr__hole" cx={center} cy={center} r={Math.max(0, radius - strokeWidth / 2)} fill="#fff" />
    </svg>
  )
}
