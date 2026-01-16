import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { ChartPanel, DataTable } from '../../components/Dashboard'
import styles from './GridSolution.module.css'

const autoFitCode = `/* 使用 auto-fit + minmax 实现自适应网格 */
.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  padding: 24px;
}

/* auto-fit: 尽可能多地放置列，空列会折叠 */
/* auto-fill: 尽可能多地放置列，空列保留 */
/* minmax(280px, 1fr): 最小280px，最大平分剩余空间 */`

const templateAreasCode = `/* 使用 grid-template-areas 定义布局 */
.dashboard {
  display: grid;
  grid-template-areas:
    "header header header header"
    "stat1  stat2  stat3  stat4"
    "chart1 chart1 chart2 chart2"
    "table  table  table  table";
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.header { grid-area: header; }
.stat1 { grid-area: stat1; }
.chart1 { grid-area: chart1; }
.table { grid-area: table; }

/* 响应式调整 */
@media (max-width: 768px) {
  .dashboard {
    grid-template-areas:
      "header"
      "stat1"
      "stat2"
      "stat3"
      "stat4"
      "chart1"
      "chart2"
      "table";
    grid-template-columns: 1fr;
  }
}`

const spanCode = `/* 使用 span 控制跨列/跨行 */
.chart-panel {
  grid-column: span 2;  /* 跨2列 */
}

.data-table {
  grid-column: 1 / -1;  /* 从第1列到最后一列 */
}

.sidebar {
  grid-row: span 3;     /* 跨3行 */
}`

const prosConsData = {
  pros: [
    '强大的二维布局能力，同时控制行和列',
    '使用 auto-fit/auto-fill 实现自适应网格',
    'grid-template-areas 直观定义布局结构',
    '支持复杂的跨行跨列布局',
  ],
  cons: [
    '学习成本相对较高',
    'IE11 支持有限（需要前缀和降级）',
    '简单布局可能过于复杂',
    '调试相对困难',
  ],
  bestFor: '复杂的看板布局、卡片网格、需要精确控制的二维布局',
  notFor: '简单的单行/单列布局（用 Flexbox 更简单）',
}

export default function GridSolution() {
  const [activeTab, setActiveTab] = useState('demo')

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>CSS Grid 方案</h1>
        <p className={styles.subtitle}>二维网格布局系统，使用 auto-fit/auto-fill 配合 minmax() 实现自适应网格</p>
      </div>

      <Tabs
        items={[
          { key: 'demo', label: '效果演示' },
          { key: 'principle', label: '原理讲解' },
          { key: 'analysis', label: '优劣分析' },
        ]}
        activeKey={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'demo' && (
        <div className={styles.demoContainer}>
          <div className={styles.demoHeader}>
            <span className={styles.demoTitle}>数据看板 Demo（CSS Grid 实现）</span>
          </div>
          <div className={styles.gridDashboard}>
            <div className={styles.gridStatCard}>
              <div className={styles.gridStatTitle}>总用户数</div>
              <div className={styles.gridStatValue}>128,456</div>
            </div>
            <div className={styles.gridStatCard}>
              <div className={styles.gridStatTitle}>活跃用户</div>
              <div className={styles.gridStatValue}>45,678</div>
            </div>
            <div className={styles.gridStatCard}>
              <div className={styles.gridStatTitle}>转化率</div>
              <div className={styles.gridStatValue}>23.5%</div>
            </div>
            <div className={styles.gridStatCard}>
              <div className={styles.gridStatTitle}>总收入</div>
              <div className={styles.gridStatValue}>¥1.2M</div>
            </div>
            <div className={styles.gridChart}>
              <ChartPanel title="趋势图（跨2列）" />
            </div>
            <div className={styles.gridChart}>
              <ChartPanel title="分布图（跨2列）" data={[30, 45, 25, 60, 35, 50]} />
            </div>
            <div className={styles.gridTable}>
              <DataTable title="详细数据（占满整行）" />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察网格自动调整列数（使用 auto-fit + minmax）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>CSS Grid</strong> 是一个二维布局系统，可以同时控制行和列。
              它将容器划分为网格，子元素可以放置在网格的任意位置。
            </p>
            <div className={styles.gridDemo}>
              <div className={styles.gridItem}>1</div>
              <div className={styles.gridItem}>2</div>
              <div className={styles.gridItem}>3</div>
              <div className={styles.gridItem}>4</div>
              <div className={`${styles.gridItem} ${styles.span2}`}>跨2列</div>
              <div className={styles.gridItem}>6</div>
              <div className={styles.gridItem}>7</div>
              <div className={`${styles.gridItem} ${styles.span4}`}>跨4列（整行）</div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="关键属性">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>grid-template-columns</div>
                  <div className={styles.stepDesc}>
                    定义列的数量和宽度。如 repeat(4, 1fr) 表示4列等宽
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>auto-fit / auto-fill</div>
                  <div className={styles.stepDesc}>
                    自动计算列数。auto-fit 会折叠空列，auto-fill 保留空列
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>minmax(min, max)</div>
                  <div className={styles.stepDesc}>
                    定义尺寸范围。如 minmax(280px, 1fr) 最小280px，最大平分空间
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>4</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>grid-template-areas</div>
                  <div className={styles.stepDesc}>
                    使用命名区域直观定义布局结构
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="自适应网格">
            <CodeBlock code={autoFitCode} language="css" title="auto-fit + minmax" />
          </PrincipleCard>

          <PrincipleCard title="命名区域布局">
            <CodeBlock code={templateAreasCode} language="css" title="grid-template-areas" />
          </PrincipleCard>

          <PrincipleCard title="跨行跨列">
            <CodeBlock code={spanCode} language="css" title="span 用法" />
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'analysis' && (
        <div>
          <ProsConsTable {...prosConsData} />
        </div>
      )}
    </div>
  )
}
