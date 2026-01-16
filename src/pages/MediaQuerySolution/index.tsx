import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { ChartPanel, DataTable } from '../../components/Dashboard'
import styles from './MediaQuerySolution.module.css'

const cssCode = `/* 移动优先策略 - 从小屏开始 */
.stat-cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* 小平板及以上 */
@media (min-width: 576px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 平板及以上 */
@media (min-width: 768px) {
  .stat-cards {
    gap: 20px;
  }
  .chart-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 桌面及以上 */
@media (min-width: 992px) {
  .stat-cards {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* 大屏 */
@media (min-width: 1400px) {
  .stat-cards {
    gap: 24px;
  }
  .stat-card {
    padding: 32px;
  }
}`

const desktopFirstCode = `/* 桌面优先策略 - 从大屏开始 */
.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

/* 小桌面 */
@media (max-width: 1199px) {
  .stat-cards {
    gap: 20px;
  }
}

/* 平板 */
@media (max-width: 991px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 手机 */
@media (max-width: 575px) {
  .stat-cards {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}`

const breakpoints = [
  { name: 'xs', range: '< 576px', device: '手机竖屏' },
  { name: 'sm', range: '≥ 576px', device: '手机横屏' },
  { name: 'md', range: '≥ 768px', device: '平板' },
  { name: 'lg', range: '≥ 992px', device: '小桌面' },
  { name: 'xl', range: '≥ 1200px', device: '桌面' },
  { name: 'xxl', range: '≥ 1400px', device: '大屏' },
]

const prosConsData = {
  pros: [
    '灵活性高，可针对不同屏幕做差异化布局',
    '纯 CSS 实现，无需 JavaScript',
    '成熟稳定，浏览器支持完善',
    '可结合其他方案使用',
  ],
  cons: [
    '需要维护多套样式代码',
    '断点选择需要经验',
    '不是等比缩放，需要设计多套布局',
    '代码量可能较大',
  ],
  bestFor: '响应式网站、多端适配、内容型网站',
  notFor: '需要等比缩放的大屏看板、固定比例展示',
}

export default function MediaQuerySolution() {
  const [activeTab, setActiveTab] = useState('demo')

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>媒体查询方案</h1>
        <p className={styles.subtitle}>使用 @media 规则根据视口宽度应用不同样式，传统响应式设计的核心技术</p>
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
            <span className={styles.demoTitle}>数据看板 Demo（媒体查询实现）</span>
          </div>
          <div className={styles.mqDashboard}>
            <div className={styles.mqStats}>
              <div className={styles.mqStatCard}>
                <div className={styles.mqStatTitle}>总用户数</div>
                <div className={styles.mqStatValue}>128,456</div>
              </div>
              <div className={styles.mqStatCard}>
                <div className={styles.mqStatTitle}>活跃用户</div>
                <div className={styles.mqStatValue}>45,678</div>
              </div>
              <div className={styles.mqStatCard}>
                <div className={styles.mqStatTitle}>转化率</div>
                <div className={styles.mqStatValue}>23.5%</div>
              </div>
              <div className={styles.mqStatCard}>
                <div className={styles.mqStatTitle}>总收入</div>
                <div className={styles.mqStatValue}>¥1.2M</div>
              </div>
            </div>
            <div className={styles.mqCharts}>
              <div className={styles.mqChart}>
                <ChartPanel title="趋势图" />
              </div>
              <div className={styles.mqChart}>
                <ChartPanel title="分布图" data={[30, 45, 25, 60, 35, 50]} />
              </div>
            </div>
            <div className={styles.mqTable}>
              <DataTable title="详细数据" />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察布局在不同断点下的变化（卡片从4列→2列→1列）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>媒体查询</strong>（Media Queries）允许根据设备特性（如视口宽度、高度、方向等）
              应用不同的 CSS 样式。通过定义断点（Breakpoints），在不同屏幕尺寸下展示不同的布局。
            </p>
          </PrincipleCard>

          <PrincipleCard title="常用断点">
            <div className={styles.breakpointList}>
              {breakpoints.map((bp) => (
                <div key={bp.name} className={styles.breakpointItem}>
                  <div className={styles.breakpointName}>{bp.name}</div>
                  <div className={styles.breakpointRange}>{bp.range}</div>
                  <div className={styles.breakpointDevice}>{bp.device}</div>
                </div>
              ))}
            </div>
          </PrincipleCard>

          <PrincipleCard title="两种策略">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>移动优先（Mobile First）</div>
                  <div className={styles.stepDesc}>
                    默认样式针对小屏，使用 min-width 逐步增强。推荐使用，代码更简洁
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>桌面优先（Desktop First）</div>
                  <div className={styles.stepDesc}>
                    默认样式针对大屏，使用 max-width 逐步降级。适合已有桌面端项目
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="移动优先示例">
            <CodeBlock code={cssCode} language="css" title="mobile-first.css" />
          </PrincipleCard>

          <PrincipleCard title="桌面优先示例">
            <CodeBlock code={desktopFirstCode} language="css" title="desktop-first.css" />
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
