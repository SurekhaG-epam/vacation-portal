import ProgressRing from './ProgressRing'

interface LeaveBalanceCardProps {
  title: string
  value: string
  progressLabel: string
}

export default function LeaveBalanceCard({ title, value, progressLabel }: LeaveBalanceCardProps) {
  return (
    <article className="leave-card" aria-label={title}>
      <div>
        <h2>{title}</h2>
        <p className="leave-value">{value}</p>
      </div>
      <ProgressRing label={progressLabel} />
    </article>
  )
}
