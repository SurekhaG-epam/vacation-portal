import React from 'react'

interface ProgressRingProps {
  label: string
  /** Progress percentage from 0 to 100. */
  progressValue: number
  size?: number
  strokeWidth?: number
  className?: string
  children?: React.ReactNode
}

export default function ProgressRing({
  label,
  progressValue,
  size = 88,
  strokeWidth = 8,
  className,
  children,
}: ProgressRingProps) {
  const clampedProgress = Math.min(100, Math.max(0, progressValue))

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - clampedProgress / 100)

  const rootClassName = ['progress-ring', className].filter(Boolean).join(' ')

  return (
    <div className={rootClassName} role="img" aria-label={`${label} (${clampedProgress}%)`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        focusable="false"
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.2}
          strokeWidth={strokeWidth}
        />

        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>

      {children ? <div className="progress-ring__content">{children}</div> : null}
    </div>
  )
}
