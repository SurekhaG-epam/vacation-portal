interface ProgressRingProps {
  /** Describes what the metric represents, e.g. "Storage used" */
  label: string
  /** Progress value from 0 to 100 */
  percent: number
  /** SVG size in px */
  size?: number
  /** Stroke width in px */
  stroke?: number
}

export default function ProgressRing({
  label,
  percent,
  size = 48,
  stroke = 4,
}: ProgressRingProps) {
  const clampedPercent = Math.max(0, Math.min(100, percent))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dashoffset = circumference * (1 - clampedPercent / 100)

  const ariaLabel = `${label}: ${Math.round(clampedPercent)}%`

  return (
    <div className="progress-ring" role="img" aria-label={ariaLabel}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.2}
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
          />
        </g>

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          aria-hidden="true"
        >
          {Math.round(clampedPercent)}%
        </text>
      </svg>
    </div>
  )
}
