import styles from './Dashboard.module.css'

interface ChartPanelProps {
  title: string
  data?: number[]
  className?: string
  style?: React.CSSProperties
}

export function ChartPanel({ title, data = [65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95, 70], className = '', style }: ChartPanelProps) {
  const maxValue = Math.max(...data)

  return (
    <div className={`${styles.chartPanel} ${className}`} style={style}>
      <div className={styles.chartHeader}>
        <span className={styles.chartTitle}>{title}</span>
      </div>
      <div className={styles.chartContent}>
        {data.map((value, index) => (
          <div
            key={index}
            className={styles.chartBar}
            style={{ height: `${(value / maxValue) * 100}%` }}
            title={`${value}`}
          />
        ))}
      </div>
    </div>
  )
}
