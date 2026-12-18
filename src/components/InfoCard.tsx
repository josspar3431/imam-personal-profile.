import type { ReactNode } from 'react'

type Props = {
  icon: ReactNode
  label: string
  value: string
}

export default function InfoCard({ icon, label, value }: Props) {
  return (
    <div className="info-card">
      <div className="info-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  )
}
