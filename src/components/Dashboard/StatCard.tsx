import styles from './Dashboard.module.css'

interface StatCardProps {
  title: string
  value: string | number
  trend?: number
  icon?: string
  color?: string
  className?: string
  style?: React.CSSProperties
}

export function StatCard({ title, value, trend, icon, color = '#4fc3f7', className = '', style }: StatCardProps) {
  return (
    <div className={`${styles.statCard} ${className}`} style={style}>
      <div className={styles.statHeader}>
        <span className={styles.statTitle}>{title}</span>
        {icon && (
          <span className={styles.statIcon} style={{ background: `${color}20`, color }}>
            {icon}
          </span>
        )}
      </div>
      <div className={styles.statValue}>{value}</div>
      {trend !== undefined && (
        <div className={`${styles.statTrend} ${trend >= 0 ? styles.up : styles.down}`}>
          <span>{trend >= 0 ? '↑' : '↓'}</span>
          <span>{Math.abs(trend)}%</span>
          <span style={{ color: '#999', marginLeft: 4 }}>较上期</span>
        </div>
      )}
    </div>
  )
}
