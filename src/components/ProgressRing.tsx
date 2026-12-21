interface ProgressRingProps {
  label: string
}

export default function ProgressRing({ label }: ProgressRingProps) {
  return (
    <div className="progress-ring" role="img" aria-label={label}>
      <span aria-hidden="true" />
    </div>
  )
}
