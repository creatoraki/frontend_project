import { Table, Card, Statistic, Progress, Tag } from 'antd'
import { ArrowUpOutlined, UserOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'
import { ProductIcon1, ProductIcon2 } from './SvgIcons'
import styles from './ScaleDashboard.module.css'

interface ScaleDashboardProps {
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
]

// 柱状图配置
const barChartOption = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    },
    textStyle: {
      fontSize: 14
    }
  },
  grid: {
    left: '8%',
    right: '4%',
    bottom: '8%',
    top: '10%',
    containLabel: false
  },
  xAxis: {
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    axisLabel: {
      fontSize: 14
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      fontSize: 14
    }
  },
  series: [
    {
      name: '销售额',
      type: 'bar',
      data: [320, 432, 301, 534, 490, 530, 420],
      itemStyle: {
        color: '#1890ff'
      },
      label: {
        show: false
      }
    }
  ]
}

// 折线图配置
const lineChartOption = {
  tooltip: {
    trigger: 'axis',
    textStyle: {
      fontSize: 14
    }
  },
  grid: {
    left: '8%',
    right: '4%',
    bottom: '8%',
    top: '10%',
    containLabel: false
  },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    axisLabel: {
      fontSize: 14
    }
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      fontSize: 14
    }
  },
  series: [
    {
      name: '访问量',
      type: 'line',
      data: [820, 932, 901, 934, 1290, 1330],
      smooth: true,
      itemStyle: {
        color: '#52c41a'
      },
      areaStyle: {
        color: 'rgba(82, 196, 26, 0.2)'
      },
      label: {
        show: false
      }
    }
  ]
}

export function ScaleDashboard({ className = '', style }: ScaleDashboardProps) {
  return (
    <div className={`${styles.scaleDashboard} ${className}`} style={style}>
      {/* 标题区域 - 使用 px 单位 */}
      <div className={styles.header}>
        <h2 className={styles.title}>数据看板</h2>
        <p className={styles.subtitle}>设计稿基准：2150×813 (2K分辨率实际可用空间)，所有尺寸使用 px 单位，通过 transform: scale() 整体缩放</p>
      </div>

      {/* 统计卡片 - 使用 px 单位 */}
      <div className={styles.statsGrid}>
        <Card variant="borderless" className={styles.statCard}>
          <Statistic
            title="总用户数"
            value={128456}
            prefix={<UserOutlined />}
            styles={{ content: { color: '#3f8600' } }}
          />
        </Card>
        <Card variant="borderless" className={styles.statCard}>
          <Statistic
            title="总订单数"
            value={45678}
            prefix={<ShoppingCartOutlined />}
            styles={{ content: { color: '#cf1322' } }}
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

      {/* 内容区域 */}
      <div className={styles.contentGrid}>
        {/* 柱状图卡片 */}
        <Card title="每周销售额" variant="borderless" className={styles.chartCard}>
          <ReactECharts option={barChartOption} style={{ height: '100%' }} />
        </Card>

        {/* 折线图卡片 */}
        <Card title="月度访问量" variant="borderless" className={styles.chartCard}>
          <ReactECharts option={lineChartOption} style={{ height: '100%' }} />
        </Card>

        {/* 进度卡片 */}
        <Card title="项目进度" variant="borderless" className={styles.progressCard}>
          <div className={styles.progressList}>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>前端开发</div>
              <Progress percent={85} strokeColor="#52c41a" />
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>后端开发</div>
              <Progress percent={70} strokeColor="#1890ff" />
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressLabel}>测试</div>
              <Progress percent={45} strokeColor="#faad14" />
            </div>
          </div>
        </Card>

        {/* 表格卡片 */}
        <Card title="产品数据" variant="borderless" className={styles.tableCard}>
          <Table
            columns={tableColumns}
            dataSource={tableData}
            pagination={false}
            size="small"
          />
        </Card>

        {/* 图片卡片 */}
        <Card title="产品展示" variant="borderless" className={styles.imageCard}>
          <div className={styles.imageGrid}>
            <div className={styles.svgWrapper}>
              <ProductIcon1 />
            </div>
            <div className={styles.svgWrapper}>
              <ProductIcon2 />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
