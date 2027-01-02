import ProgressRing from './ProgressRing'

interface LeaveBalanceCardProps {
  title: string
  value: string
  progressLabel: string
  progressPercent: number
}

export default function LeaveBalanceCard({
  title,
  value,
  progressLabel,
  progressPercent,
}: LeaveBalanceCardProps) {
  return (
    <article className="leave-card" aria-label={title}>
      <div>
        <h2>{title}</h2>
        <p className="leave-value">{value}</p>
      </div>
      <ProgressRing label={progressLabel} percent={progressPercent} />
    </article>
  )
}
