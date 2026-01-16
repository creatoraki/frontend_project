import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard, Formula } from '../../components/Teaching'
import { ChartPanel, DataTable } from '../../components/Dashboard'
import styles from './VwVhSolution.module.css'

const cssCode = `/* 设计稿宽度 1920px */
/* 192px 的元素 → (192 / 1920) × 100 = 10vw */

.dashboard {
  padding: 1.25vw;  /* 24px in 1920px */
}

.stat-card {
  width: 23.44vw;   /* 450px in 1920px */
  height: 8.33vw;   /* 160px in 1920px */
  padding: 1.25vw;
  border-radius: 0.63vw;
}

.stat-value {
  font-size: 1.88vw;  /* 36px in 1920px */
  font-weight: 600;
}

.chart-panel {
  height: 20.83vw;  /* 400px in 1920px */
}`

const cssVarCode = `/* 使用 CSS 变量简化计算 */
:root {
  --vw-ratio: calc(100vw / 1920);
}

.card {
  /* 直接使用设计稿尺寸 */
  width: calc(450 * var(--vw-ratio));
  height: calc(160 * var(--vw-ratio));
  padding: calc(24 * var(--vw-ratio));
}

.title {
  font-size: calc(36 * var(--vw-ratio));
}`

const prosConsData = {
  pros: [
    '纯 CSS 实现，无需 JavaScript',
    '性能好，浏览器原生支持',
    '实时响应视口变化，无延迟',
    '可结合 vh 实现高度自适应',
  ],
  cons: [
    '计算相对复杂，需要换算百分比',
    '字体使用 vw 在极端尺寸下体验差',
    '横竖屏切换可能导致布局问题',
    '无法设置最大/最小限制（需配合 clamp）',
  ],
  bestFor: '简单的全屏展示页面、Landing Page、大屏看板',
  notFor: '需要精确控制的复杂布局、移动端横竖屏适配',
}

export default function VwVhSolution() {
  const [activeTab, setActiveTab] = useState('demo')

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>vw/vh 方案</h1>
        <p className={styles.subtitle}>使用视口百分比单位，1vw = 视口宽度的1%，纯 CSS 实现响应式</p>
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
            <span className={styles.demoTitle}>数据看板 Demo（vw/vh 实现）</span>
          </div>
          <div className={styles.vwDashboard}>
            <div className={styles.vwStats}>
              <div className={styles.vwStatCard}>
                <div className={styles.vwStatTitle}>总用户数</div>
                <div className={styles.vwStatValue}>128,456</div>
              </div>
              <div className={styles.vwStatCard}>
                <div className={styles.vwStatTitle}>活跃用户</div>
                <div className={styles.vwStatValue}>45,678</div>
              </div>
              <div className={styles.vwStatCard}>
                <div className={styles.vwStatTitle}>转化率</div>
                <div className={styles.vwStatValue}>23.5%</div>
              </div>
              <div className={styles.vwStatCard}>
                <div className={styles.vwStatTitle}>总收入</div>
                <div className={styles.vwStatValue}>¥1.2M</div>
              </div>
            </div>
            <div className={styles.vwCharts}>
              <div className={styles.vwChart}>
                <ChartPanel title="趋势图" />
              </div>
              <div className={styles.vwChart}>
                <ChartPanel title="分布图" data={[30, 45, 25, 60, 35, 50]} />
              </div>
            </div>
            <div className={styles.vwTable}>
              <DataTable title="详细数据" />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察看板内容的等比缩放效果（纯 CSS 实现）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>vw</strong>（viewport width）和 <strong>vh</strong>（viewport height）是相对于视口尺寸的单位。
            </p>
            <ul style={{ marginTop: 12, paddingLeft: 20 }}>
              <li>1vw = 视口宽度的 1%</li>
              <li>1vh = 视口高度的 1%</li>
              <li>1vmin = vw 和 vh 中较小的值</li>
              <li>1vmax = vw 和 vh 中较大的值</li>
            </ul>
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <Formula>
              元素尺寸(vw) = (设计稿尺寸 / 设计稿宽度) × 100
            </Formula>
            <p style={{ marginTop: 12 }}>
              例如：设计稿宽度 1920px，元素宽度 192px
            </p>
            <Formula>
              元素宽度 = (192 / 1920) × 100 = 10vw
            </Formula>
          </PrincipleCard>

          <PrincipleCard title="实现步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>确定设计稿尺寸</div>
                  <div className={styles.stepDesc}>
                    通常大屏设计稿宽度为 1920px，移动端为 375px 或 750px
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>换算 vw 值</div>
                  <div className={styles.stepDesc}>
                    将设计稿中的 px 值按公式换算为 vw。可使用 CSS 变量简化计算
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>处理字体大小</div>
                  <div className={styles.stepDesc}>
                    字体建议配合 clamp() 设置最小值，避免极端尺寸下过小
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="基础用法">
            <CodeBlock code={cssCode} language="css" title="dashboard.css" />
          </PrincipleCard>

          <PrincipleCard title="使用 CSS 变量简化">
            <CodeBlock code={cssVarCode} language="css" title="使用 CSS 变量" />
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
