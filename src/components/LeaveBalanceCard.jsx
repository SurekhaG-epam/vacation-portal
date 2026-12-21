import ProgressRing from './ProgressRing.jsx'

export default function LeaveBalanceCard({ title, value, progressLabel }) {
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
