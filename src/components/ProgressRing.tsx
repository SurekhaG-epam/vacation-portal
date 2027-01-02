import React from 'react'

interface ProgressRingProps {
  label: string
  /** Progress percentage from 0 to 100. */
  progressValue: number
  /** Optional presentational text displayed in the center of the ring (e.g., "72%"). */
  progressLabel?: string
  size?: number
  strokeWidth?: number
}

export default function ProgressRing({
  label,
  progressValue,
  progressLabel,
  size = 88,
  strokeWidth = 8,
}: ProgressRingProps) {
  const clampedProgress = Math.min(100, Math.max(0, progressValue))

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - clampedProgress / 100)
  const center = size / 2

  return (
    <div role="img" aria-label={label}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.2}
          strokeWidth={strokeWidth}
        />

        {/* Progress */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${center} ${center})`}
        />

        {progressLabel ? (
          <text
            x={center}
            y={center}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="currentColor"
            opacity={0.9}
            aria-hidden="true"
          >
            {progressLabel}
          </text>
        ) : null}
      </svg>
    </div>
  )
}
