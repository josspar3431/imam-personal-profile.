type Props = {
  name: string
  detail: string
}

export default function SkillItem({ name, detail }: Props) {
  return (
    <div className="skill-item">
      <strong>{name}</strong>
      <span>{detail}</span>
    </div>
  )
}
