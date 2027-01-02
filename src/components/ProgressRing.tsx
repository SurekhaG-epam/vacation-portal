import React from 'react'

interface CircularProgressRingProps {
  /** Accessible label describing what this progress represents (e.g., "Profile completion"). */
  label: string
  /** Progress percentage from 0 to 100. Used to compute stroke-dashoffset only. */
  progressValue: number
  /** Optional visible text displayed in the center of the ring (e.g., "72%"). */
  progressLabel?: string
  size?: number
  strokeWidth?: number
  /** Track stroke color. */
  trackColor?: string
  /** Progress stroke color. */
  progressColor?: string
}

const srOnlyStyles: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
}

export default function CircularProgressRing({
  label,
  progressValue,
  progressLabel,
  size = 88,
  strokeWidth = 8,
  trackColor = 'currentColor',
  progressColor = 'currentColor',
}: CircularProgressRingProps) {
  const clampedProgress = Math.min(100, Math.max(0, progressValue))

  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - clampedProgress / 100)

  const titleId = React.useId()

  return (
    <div role="img" aria-labelledby={titleId} style={{ position: 'relative', display: 'inline-block' }}>
      {/* Visually hidden text for screen readers (redundant but robust across AT/SVG combos). */}
      <span style={srOnlyStyles}>
        {label} {Math.round(clampedProgress)}%
      </span>

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        focusable="false"
      >
        <title id={titleId}>
          {label} {Math.round(clampedProgress)}%
        </title>

        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeOpacity={0.2}
          strokeWidth={strokeWidth}
        />

        {/* Progress */}
        <circle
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

        {progressLabel ? (
          <text
            x={center}
            y={center}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={progressColor}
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