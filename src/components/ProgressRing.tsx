import React from 'react'

export interface ProgressRingProps {
  label: string
  percent: number
  size?: number
  strokeWidth?: number
  className?: string
}

export default function ProgressRing({
  label,
  percent,
  size = 88,
  strokeWidth = 10,
  className,
}: ProgressRingProps) {
  const clampedPercent = Math.min(100, Math.max(0, percent))

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  const strokeDasharray = circumference
  const strokeDashoffset = circumference * (1 - clampedPercent / 100)

  const center = size / 2
  const cutoutRadius = Math.max(0, radius - strokeWidth / 2)

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      focusable="false"
      className={className}
    >
      <title>{label}</title>

      <circle
        className="progress-ring__track"
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        strokeWidth={strokeWidth}
      />

      <circle
        className="progress-ring__progress"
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

      <circle cx={center} cy={center} r={cutoutRadius} fill="white" />
    </svg>
  )
}
