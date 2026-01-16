import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { ChartPanel, DataTable } from '../../components/Dashboard'
import styles from './ClampSolution.module.css'

const basicCode = `/* clamp() 基础语法 */
/* clamp(最小值, 首选值, 最大值) */

.title {
  /* 字体大小在 16px 到 32px 之间，首选 4vw */
  font-size: clamp(16px, 4vw, 32px);
}

.container {
  /* 宽度在 300px 到 1200px 之间，首选 90% */
  width: clamp(300px, 90%, 1200px);
}

.card {
  /* 内边距在 12px 到 32px 之间，首选 2vw */
  padding: clamp(12px, 2vw, 32px);
}`

const formulaCode = `/* clamp() 计算公式 */

/* 等价于 max(MIN, min(VAL, MAX)) */
/* 当 VAL < MIN 时，使用 MIN */
/* 当 VAL > MAX 时，使用 MAX */
/* 当 MIN <= VAL <= MAX 时，使用 VAL */

/* 实用公式：基于视口的流式缩放 */
/* clamp(minSize, minSize + (maxSize - minSize) * (100vw - minVw) / (maxVw - minVw), maxSize) */

/* 简化版：线性插值 */
.fluid-text {
  /* 在 320px 到 1200px 视口间，字体从 16px 到 24px 线性变化 */
  font-size: clamp(16px, calc(16px + (24 - 16) * (100vw - 320px) / (1200 - 320)), 24px);

  /* 简化写法 */
  font-size: clamp(16px, 1rem + 0.5vw, 24px);
}`

const dashboardCode = `/* 数据看板中的 clamp() 应用 */

.dashboard {
  padding: clamp(16px, 3vw, 40px);
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(clamp(200px, 20vw, 280px), 1fr));
  gap: clamp(12px, 2vw, 24px);
}

.stat-card {
  padding: clamp(16px, 2vw, 24px);
  border-radius: clamp(8px, 1vw, 16px);
}

.stat-value {
  font-size: clamp(24px, 4vw, 48px);
}

.stat-title {
  font-size: clamp(12px, 1.5vw, 16px);
}

.chart-panel {
  min-height: clamp(200px, 30vh, 400px);
}`

const prosConsData = {
  pros: [
    '纯 CSS 实现，无需 JavaScript',
    '平滑过渡，无断点跳跃',
    '可与其他单位混合使用',
    '代码简洁，易于维护',
  ],
  cons: [
    '浏览器兼容性要求（IE 不支持）',
    '复杂计算时公式较长',
    '调试时不如媒体查询直观',
    '极端情况下可能需要配合媒体查询',
  ],
  bestFor: '流式排版、响应式字体、自适应间距、渐进式布局',
  notFor: '需要精确断点控制的布局、需要支持 IE 的项目',
}

export default function ClampSolution() {
  const [activeTab, setActiveTab] = useState('demo')

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>clamp() 方案</h1>
        <p className={styles.subtitle}>CSS 数学函数，在最小值和最大值之间选择一个首选值，实现平滑的响应式效果</p>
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
            <span className={styles.demoTitle}>数据看板 Demo（clamp() 实现）</span>
          </div>
          <div className={styles.clampDashboard}>
            <div className={styles.clampStats}>
              <div className={styles.clampStatCard}>
                <div className={styles.clampStatTitle}>总用户数</div>
                <div className={styles.clampStatValue}>128,456</div>
              </div>
              <div className={styles.clampStatCard}>
                <div className={styles.clampStatTitle}>活跃用户</div>
                <div className={styles.clampStatValue}>45,678</div>
              </div>
              <div className={styles.clampStatCard}>
                <div className={styles.clampStatTitle}>转化率</div>
                <div className={styles.clampStatValue}>23.5%</div>
              </div>
              <div className={styles.clampStatCard}>
                <div className={styles.clampStatTitle}>总收入</div>
                <div className={styles.clampStatValue}>¥1.2M</div>
              </div>
            </div>
            <div className={styles.clampCharts}>
              <div className={styles.clampChart}>
                <ChartPanel title="趋势图" />
              </div>
              <div className={styles.clampChart}>
                <ChartPanel title="分布图" data={[30, 45, 25, 60, 35, 50]} />
              </div>
            </div>
            <div className={styles.clampTable}>
              <DataTable title="详细数据" />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察字体、间距、卡片尺寸的平滑变化（无断点跳跃）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>clamp()</strong> 是 CSS 数学函数，接受三个参数：最小值、首选值、最大值。
              它会在最小值和最大值之间选择一个合适的值，实现平滑的响应式效果，无需断点。
            </p>
            <div className={styles.clampDemo}>
              <div className={styles.clampVisual}>
                <div className={styles.clampBar}>
                  <div className={styles.clampMin}>MIN</div>
                  <div className={styles.clampPreferred}>首选值 (VAL)</div>
                  <div className={styles.clampMax}>MAX</div>
                </div>
                <div className={styles.clampResult}>
                  结果 = max(MIN, min(VAL, MAX))
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="工作原理">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>当 VAL &lt; MIN</div>
                  <div className={styles.stepDesc}>
                    首选值小于最小值时，使用最小值。例如：clamp(16px, 1vw, 32px) 在窄屏时使用 16px
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>当 MIN ≤ VAL ≤ MAX</div>
                  <div className={styles.stepDesc}>
                    首选值在范围内时，使用首选值。这是响应式变化的区间
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>当 VAL &gt; MAX</div>
                  <div className={styles.stepDesc}>
                    首选值大于最大值时，使用最大值。例如：clamp(16px, 4vw, 32px) 在宽屏时使用 32px
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="基础语法">
            <CodeBlock code={basicCode} language="css" title="clamp() 基础" />
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <CodeBlock code={formulaCode} language="css" title="公式详解" />
          </PrincipleCard>

          <PrincipleCard title="看板应用">
            <CodeBlock code={dashboardCode} language="css" title="实际应用" />
          </PrincipleCard>

          <PrincipleCard title="常用场景">
            <table className={styles.propertyTable}>
              <thead>
                <tr>
                  <th>场景</th>
                  <th>示例</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>响应式字体</td>
                  <td><code>font-size: clamp(1rem, 2.5vw, 2rem)</code></td>
                  <td>字体随视口平滑缩放</td>
                </tr>
                <tr>
                  <td>自适应间距</td>
                  <td><code>padding: clamp(1rem, 3vw, 3rem)</code></td>
                  <td>间距随视口调整</td>
                </tr>
                <tr>
                  <td>流式宽度</td>
                  <td><code>width: clamp(300px, 80%, 1200px)</code></td>
                  <td>宽度有上下限</td>
                </tr>
                <tr>
                  <td>弹性圆角</td>
                  <td><code>border-radius: clamp(4px, 1vw, 16px)</code></td>
                  <td>圆角随尺寸变化</td>
                </tr>
              </tbody>
            </table>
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
