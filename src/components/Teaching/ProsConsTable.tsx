import styles from './Teaching.module.css'

interface ProsConsTableProps {
  pros: string[]
  cons: string[]
  bestFor?: string
  notFor?: string
}

export function ProsConsTable({ pros, cons, bestFor, notFor }: ProsConsTableProps) {
  return (
    <div>
      <div className={styles.prosConsTable}>
        <div className={styles.prosSection}>
          <div className={styles.sectionTitle}>
            <span>✓</span> 优势
          </div>
          <ul className={styles.itemList}>
            {pros.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.consSection}>
          <div className={styles.sectionTitle}>
            <span>✗</span> 劣势
          </div>
          <ul className={styles.itemList}>
            {cons.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      {(bestFor || notFor) && (
        <div className={styles.prosConsTable}>
          {bestFor && (
            <div className={styles.scenarioCard}>
              <div className={styles.scenarioTitle}>适用场景</div>
              <div className={styles.scenarioContent}>{bestFor}</div>
            </div>
          )}
          {notFor && (
            <div className={`${styles.scenarioCard} ${styles.notForCard}`}>
              <div className={styles.scenarioTitle}>不适用场景</div>
              <div className={styles.scenarioContent}>{notFor}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
