import React from 'react'

export interface CircularProgressRingProps {
  label: string
  percentage: number
  size?: number
  strokeWidth?: number
  trackColor?: string
  progressColor?: string
}

export default function CircularProgressRing({
  label,
  percentage,
  size = 88,
  strokeWidth = 10,
  trackColor = '#d9e7fb',
  progressColor = '#2457c5',
}: CircularProgressRingProps) {
  const pct = Math.min(100, Math.max(0, percentage))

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
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <circle
        className="progress-ring-progress"
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={progressColor}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={progressOffset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  )
}