import styles from './Dashboard.module.css'

interface TableRow {
  id: number
  name: string
  value: string | number
  status: 'success' | 'warning' | 'error'
  date: string
}

interface DataTableProps {
  title: string
  data?: TableRow[]
  className?: string
  style?: React.CSSProperties
}

const defaultData: TableRow[] = [
  { id: 1, name: '项目 A', value: '¥128,456', status: 'success', date: '2024-01-15' },
  { id: 2, name: '项目 B', value: '¥85,234', status: 'success', date: '2024-01-14' },
  { id: 3, name: '项目 C', value: '¥45,678', status: 'warning', date: '2024-01-13' },
  { id: 4, name: '项目 D', value: '¥23,456', status: 'error', date: '2024-01-12' },
  { id: 5, name: '项目 E', value: '¥156,789', status: 'success', date: '2024-01-11' },
]

const statusText = {
  success: '正常',
  warning: '警告',
  error: '异常',
}

export function DataTable({ title, data = defaultData, className = '', style }: DataTableProps) {
  return (
    <div className={`${styles.dataTable} ${className}`} style={style}>
      <div className={styles.tableTitle}>{title}</div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>名称</th>
            <th>数值</th>
            <th>状态</th>
            <th>日期</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.value}</td>
              <td>
                <span className={`${styles.statusBadge} ${styles[row.status]}`}>
                  {statusText[row.status]}
                </span>
              </td>
              <td>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
