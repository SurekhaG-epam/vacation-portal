export default function ProgressRing({ label }) {
  return (
    <div className="progress-ring" role="img" aria-label={label}>
      <span aria-hidden="true" />
    </div>
  )
}
