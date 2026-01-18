import { Table, Image, Card, Statistic, Progress, Tag } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { ProductIcon1, ProductIcon2, ProductIcon3, ProductIcon4 } from './SvgIcons'
import styles from './FlexDashboard.module.css'

interface FlexDashboardProps {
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
]

const tableData = [
  { key: '1', name: '产品 A', sales: 1234, status: '热销' },
  { key: '2', name: '产品 B', sales: 987, status: '正常' },
  { key: '3', name: '产品 C', sales: 654, status: '滞销' },
  { key: '4', name: '产品 D', sales: 2345, status: '热销' },
]

export function FlexDashboard({ className = '', style }: FlexDashboardProps) {
  return (
    <div className={`${styles.flexDashboard} ${className}`} style={style}>
      {/* 统计卡片行 - flex布局自动换行 */}
      <div className={styles.statsRow}>
        <Card variant="borderless" className={styles.statCard}>
          <Statistic
            title="总用户数"
            value={128456}
            prefix={<UserOutlined />}
            styles={{ content: { color: '#3f8600' } }}
            suffix={<ArrowUpOutlined />}
          />
        </Card>
        <Card variant="borderless" className={styles.statCard}>
          <Statistic
            title="总订单数"
            value={45678}
            prefix={<ShoppingCartOutlined />}
            styles={{ content: { color: '#cf1322' } }}
            suffix={<ArrowDownOutlined />}
          />
        </Card>
        <Card variant="borderless" className={styles.statCard}>
          <Statistic
            title="转化率"
            value={23.5}
            precision={1}
            suffix="%"
            styles={{ content: { color: '#1890ff' } }}
          />
        </Card>
        <Card variant="borderless" className={styles.statCard}>
          <Statistic
            title="总收入"
            value={1234567}
            prefix="¥"
            styles={{ content: { color: '#722ed1' } }}
          />
        </Card>
      </div>

      {/* 内容区域 - flex布局 */}
      <div className={styles.contentRow}>
        {/* 左侧：进度指标 */}
        <Card title="项目进度" variant="borderless" className={styles.progressCard}>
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

        {/* 右侧：数据表格 */}
        <Card title="产品销售数据" variant="borderless" className={styles.tableCard}>
          <Table
            columns={tableColumns}
            dataSource={tableData}
            pagination={false}
            size="small"
          />
        </Card>
      </div>

      {/* 底部：图片展示 - flex布局自动换行 */}
      <div className={styles.imageRow}>
        <Card title="产品展示" variant="borderless" className={styles.imageCard}>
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
    </div>
  )
}
