import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import {
  StatCard,
  ProgressBar,
  AvatarList,
  MiniChart,
  TagCloud,
  IconButtonGroup,
  NotificationCard,
  RatingStars,
  StatusIndicator,
} from '../../components/GridDemo'
import styles from './FlexboxSolution.module.css'

const basicCode = `/* Flexbox 基础用法 */
.stat-cards {
  display: flex;
  flex-wrap: wrap;  /* 允许换行 */
  gap: 20px;
}

.stat-card {
  flex: 1 1 200px;  /* grow shrink basis */
  min-width: 200px;
  max-width: 300px;
}

/* flex: 1 1 200px 等价于: */
/* flex-grow: 1;    有剩余空间时放大 */
/* flex-shrink: 1;  空间不足时缩小 */
/* flex-basis: 200px; 初始大小 */`

const layoutCode = `/* 常见布局模式 */

/* 1. 等分布局 */
.equal-row {
  display: flex;
}
.equal-row > * {
  flex: 1;
}

/* 2. 固定 + 自适应 */
.sidebar-layout {
  display: flex;
}
.sidebar {
  width: 240px;
  flex-shrink: 0;
}
.main {
  flex: 1;
}

/* 3. 居中布局 */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 4. 两端对齐 */
.space-between {
  display: flex;
  justify-content: space-between;
}`

const responsiveCode = `/* 响应式 Flexbox */
.charts-row {
  display: flex;
  gap: 20px;
}

.chart-panel {
  flex: 1;
  min-width: 300px;
}

/* 小屏幕垂直排列 */
@media (max-width: 768px) {
  .charts-row {
    flex-direction: column;
  }

  .chart-panel {
    flex: none;
    width: 100%;
  }
}`

const prosConsData = {
  pros: [
    '简单易用，学习成本低',
    '浏览器支持完善（IE10+）',
    '适合一维布局（单行或单列）',
    '强大的对齐和分布能力',
  ],
  cons: [
    '复杂的二维布局需要嵌套',
    '不如 Grid 适合复杂网格',
    '某些场景需要配合媒体查询',
    '旧版语法兼容性问题',
  ],
  bestFor: '导航栏、卡片列表、表单布局、简单的响应式布局',
  notFor: '复杂的二维网格布局（用 Grid 更合适）',
}

export default function FlexboxSolution() {
  const [activeTab, setActiveTab] = useState('demo')

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Flexbox 方案</h1>
        <p className={styles.subtitle}>一维弹性布局，通过 flex-grow/shrink/basis 控制元素伸缩</p>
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
            <span className={styles.demoTitle}>3x3 网格 Demo（Flexbox 实现）</span>
          </div>
          <div className={styles.flexGrid}>
            <div className={styles.flexGridItem}>
              <StatCard title="总用户数" value="128,456" variant="blue" />
            </div>
            <div className={styles.flexGridItem}>
              <ProgressBar label="系统性能" value={87} variant="blue" />
            </div>
            <div className={styles.flexGridItem}>
              <AvatarList avatars={['A', 'B', 'C', 'D', 'E', 'F']} variant="pink" />
            </div>
            <div className={styles.flexGridItem}>
              <MiniChart data={[30, 45, 25, 60, 35, 50, 40, 55]} variant="blue" />
            </div>
            <div className={styles.flexGridItem}>
              <TagCloud
                tags={['Flex', 'Wrap', 'Grow', 'Shrink', 'Basis', 'Responsive', 'Layout', 'Adaptive']}
                variant="pink"
              />
            </div>
            <div className={styles.flexGridItem}>
              <IconButtonGroup icons={['⚡', '🎨', '🚀', '💎', '🔥']} variant="blue" />
            </div>
            <div className={styles.flexGridItem}>
              <NotificationCard
                icon="📢"
                title="弹性布局"
                description="使用 flex-wrap 实现自动换行"
                time="刚刚"
                variant="green"
              />
            </div>
            <div className={styles.flexGridItem}>
              <RatingStars rating={4.6} variant="pink" />
            </div>
            <div className={styles.flexGridItem}>
              <StatusIndicator status="弹性伸缩" shape="circle" variant="green" />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察 Flexbox 的弹性伸缩和自动换行效果（flex-wrap + flex-basis）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>Flexbox</strong>（弹性盒子）是一维布局系统，擅长处理单行或单列的元素排列。
              通过 flex-grow、flex-shrink、flex-basis 三个属性控制元素的伸缩行为。
            </p>
            <div className={styles.flexDemo}>
              <div className={styles.flexItem}>固定</div>
              <div className={`${styles.flexItem} ${styles.grow}`}>flex: 1（自动填充）</div>
              <div className={styles.flexItem}>固定</div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="关键属性">
            <table className={styles.propertyTable}>
              <thead>
                <tr>
                  <th>属性</th>
                  <th>说明</th>
                  <th>常用值</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>flex-grow</code></td>
                  <td>有剩余空间时的放大比例</td>
                  <td>0（不放大）、1（等比放大）</td>
                </tr>
                <tr>
                  <td><code>flex-shrink</code></td>
                  <td>空间不足时的缩小比例</td>
                  <td>0（不缩小）、1（等比缩小）</td>
                </tr>
                <tr>
                  <td><code>flex-basis</code></td>
                  <td>元素的初始大小</td>
                  <td>auto、200px、0</td>
                </tr>
                <tr>
                  <td><code>flex</code></td>
                  <td>简写属性</td>
                  <td>1、1 1 200px、none</td>
                </tr>
              </tbody>
            </table>
          </PrincipleCard>

          <PrincipleCard title="基础用法">
            <CodeBlock code={basicCode} language="css" title="flex 基础" />
          </PrincipleCard>

          <PrincipleCard title="常见布局模式">
            <CodeBlock code={layoutCode} language="css" title="布局模式" />
          </PrincipleCard>

          <PrincipleCard title="响应式 Flexbox">
            <CodeBlock code={responsiveCode} language="css" title="响应式" />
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
