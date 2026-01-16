import styles from './Teaching.module.css'

interface PrincipleCardProps {
  title: string
  children: React.ReactNode
}

export function PrincipleCard({ title, children }: PrincipleCardProps) {
  return (
    <div className={styles.principleCard}>
      <div className={styles.principleTitle}>
        <span>💡</span> {title}
      </div>
      <div className={styles.principleContent}>{children}</div>
    </div>
  )
}

interface FormulaProps {
  children: React.ReactNode
}

export function Formula({ children }: FormulaProps) {
  return <div className={styles.formula}>{children}</div>
}
