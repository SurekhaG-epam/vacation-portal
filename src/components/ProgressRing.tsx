import React from 'react'

export interface ProgressRingProps {
  label: string
  percent: number
  size?: number
  strokeWidth?: number
}

export default function ProgressRing({
  label,
  percent,
  size = 88,
  strokeWidth = 10,
}: ProgressRingProps) {
  const pct = Math.min(100, Math.max(0, percent))

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const progressOffset = circumference * (1 - pct / 100)

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      className="progress-ring-svg"
    >
      <title>{label}</title>

      <circle
        className="progress-ring-track"
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#d9e7fb"
        strokeWidth={strokeWidth}
      />

      <circle
        className="progress-ring-progress"
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#2457c5"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={progressOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  )
}