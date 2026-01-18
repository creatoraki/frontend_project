import { Table, Image, Card, Statistic, Progress, Tag } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { ProductIcon1, ProductIcon2, ProductIcon3, ProductIcon4 } from './SvgIcons'
import styles from './ComplexDashboard.module.css'

interface ComplexDashboardProps {
  className?: string
  style?: React.CSSProperties
}

// 表格数据
const tableColumns = [
  {
    title: '产品名称',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '销量',
    dataIndex: 'sales',
    key: 'sales',
    sorter: (a: any, b: any) => a.sales - b.sales,
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => {
      const color = status === '热销' ? 'red' : status === '正常' ? 'green' : 'orange'
      return <Tag color={color}>{status}</Tag>
    },
  },
  {
    title: '库存',
    dataIndex: 'stock',
    key: 'stock',
  },
]

const tableData = [
  { key: '1', name: '产品 A', sales: 1234, status: '热销', stock: 456 },
  { key: '2', name: '产品 B', sales: 987, status: '正常', stock: 789 },
  { key: '3', name: '产品 C', sales: 654, status: '滞销', stock: 1234 },
  { key: '4', name: '产品 D', sales: 2345, status: '热销', stock: 234 },
  { key: '5', name: '产品 E', sales: 876, status: '正常', stock: 567 },
]

// 图片数据
const imageData = [
  'https://via.placeholder.com/300x200/4fc3f7/ffffff?text=Image+1',
  'https://via.placeholder.com/300x200/66bb6a/ffffff?text=Image+2',
  'https://via.placeholder.com/300x200/ffa726/ffffff?text=Image+3',
  'https://via.placeholder.com/300x200/ef5350/ffffff?text=Image+4',
]

export function ComplexDashboard({ className = '', style }: ComplexDashboardProps) {
  return (
    <div className={`${styles.complexDashboard} ${className}`} style={style}>
      {/* Panel 1: 占据格子1和2 - 统计卡片 */}
      <div className={styles.panel1}>
        <Card variant="borderless" className={styles.card}>
          <div className={styles.statsRow}>
            <Statistic
              title="总用户数"
              value={128456}
              prefix={<UserOutlined />}
              styles={{ content: { color: '#3f8600' } }}
              suffix={<ArrowUpOutlined />}
            />
            <Statistic
              title="总订单数"
              value={45678}
              prefix={<ShoppingCartOutlined />}
              styles={{ content: { color: '#cf1322' } }}
              suffix={<ArrowDownOutlined />}
            />
            <Statistic
              title="转化率"
              value={23.5}
              precision={1}
              suffix="%"
              styles={{ content: { color: '#1890ff' } }}
            />
            <Statistic
              title="总收入"
              value={1234567}
              prefix="¥"
              styles={{ content: { color: '#722ed1' } }}
            />
          </div>
        </Card>
      </div>

      {/* Panel 2: 占据格子3和6 - 进度指标 */}
      <div className={styles.panel2}>
        <Card title="项目进度" bordered={false} className={styles.card}>
          <div className={styles.progressList}>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>前端开发</div>
              <Progress percent={85} status="active" strokeColor="#52c41a" />
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>后端开发</div>
              <Progress percent={70} status="active" strokeColor="#1890ff" />
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>测试</div>
              <Progress percent={45} status="active" strokeColor="#faad14" />
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>部署</div>
              <Progress percent={20} status="active" strokeColor="#f5222d" />
            </div>
          </div>
        </Card>
      </div>

      {/* Panel 3: 占据格子4和7 - 图片展示 */}
      <div className={styles.panel3}>
        <Card title="产品图片" bordered={false} className={styles.card}>
          <div className={styles.imageGrid}>
            <div className={styles.svgWrapper}>
              <ProductIcon1 />
            </div>
            <div className={styles.svgWrapper}>
              <ProductIcon2 />
            </div>
            <div className={styles.svgWrapper}>
              <ProductIcon3 />
            </div>
            <div className={styles.svgWrapper}>
              <ProductIcon4 />
            </div>
          </div>
        </Card>
      </div>

      {/* Panel 4: 占据格子5和8 - 数据表格 */}
      <div className={styles.panel4}>
        <Card title="产品销售数据" bordered={false} className={styles.card}>
          <Table
            columns={tableColumns}
            dataSource={tableData}
            pagination={false}
            size="small"
            className={styles.table}
          />
        </Card>
      </div>

      {/* Panel 5: 占据格子9 - 快速统计 */}
      <div className={styles.panel5}>
        <Card variant="borderless" className={styles.card}>
          <Statistic
            title="今日访问"
            value={8956}
            styles={{ content: { color: '#3f8600', fontSize: '28px' } }}
            prefix={<ArrowUpOutlined />}
            suffix="次"
          />
          <div style={{ marginTop: 16, fontSize: 12, color: '#999' }}>
            较昨日增长 12.5%
          </div>
        </Card>
      </div>
    </div>
  )
}
