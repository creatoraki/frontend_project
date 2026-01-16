import { useState, useEffect } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard, Formula } from '../../components/Teaching'
import { StatCard, ChartPanel, DataTable } from '../../components/Dashboard'
import styles from './RemSolution.module.css'

const jsCode = `// 动态设置根字体大小
function setRemUnit() {
  const designWidth = 1920; // 设计稿宽度
  const baseFontSize = 100; // 基准字体大小(便于计算)
  const scale = document.documentElement.clientWidth / designWidth;
  document.documentElement.style.fontSize = baseFontSize * scale + 'px';
}

// 监听窗口变化
window.addEventListener('resize', setRemUnit);
// 初始化
setRemUnit();`

const cssCode = `/* 设计稿中 192px 的元素 → 1.92rem */
.dashboard {
  padding: 0.24rem;
}

.stat-card {
  width: 4.5rem;
  height: 1.6rem;
  padding: 0.24rem;
  border-radius: 0.12rem;
}

.stat-value {
  font-size: 0.36rem;
  font-weight: 600;
}

.chart-panel {
  width: 9.2rem;
  height: 4rem;
}`

const prosConsData = {
  pros: [
    '等比例缩放，设计稿还原度高',
    '兼容性好，支持所有现代浏览器',
    '计算简单，设计稿尺寸 / 100 即可得到 rem 值',
    '适合固定比例的大屏看板场景',
  ],
  cons: [
    '需要 JavaScript 动态计算根字体大小',
    '字体也会等比缩放，小屏幕下可能过小',
    '无法针对不同屏幕做差异化布局调整',
    '页面加载时可能有短暂的样式闪烁',
  ],
  bestFor: '大屏数据看板、展厅展示、固定比例的展示页面',
  notFor: '需要响应式布局调整的复杂应用、移动端适配',
}

export default function RemSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [remBase, setRemBase] = useState(100)

  useEffect(() => {
    const updateRemBase = () => {
      const designWidth = 1920
      const baseFontSize = 100
      const scale = window.innerWidth / designWidth
      setRemBase(Math.round(baseFontSize * scale))
    }
    updateRemBase()
    window.addEventListener('resize', updateRemBase)
    return () => window.removeEventListener('resize', updateRemBase)
  }, [])

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>rem 方案</h1>
        <p className={styles.subtitle}>基于根字体大小的相对单位适配方案，通过动态计算 html 的 font-size 实现等比缩放</p>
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
            <span className={styles.demoTitle}>数据看板 Demo（rem 实现）</span>
            <div className={styles.demoActions}>
              <span className={styles.actionBtn}>
                当前根字体: {remBase}px
              </span>
            </div>
          </div>
          <div className={styles.remDashboard} style={{ fontSize: `${remBase}px` }}>
            <div className={styles.remStats}>
              <div className={styles.remStatCard}>
                <div className={styles.remStatTitle}>总用户数</div>
                <div className={styles.remStatValue}>128,456</div>
              </div>
              <div className={styles.remStatCard}>
                <div className={styles.remStatTitle}>活跃用户</div>
                <div className={styles.remStatValue}>45,678</div>
              </div>
              <div className={styles.remStatCard}>
                <div className={styles.remStatTitle}>转化率</div>
                <div className={styles.remStatValue}>23.5%</div>
              </div>
              <div className={styles.remStatCard}>
                <div className={styles.remStatTitle}>总收入</div>
                <div className={styles.remStatValue}>¥1.2M</div>
              </div>
            </div>
            <div className={styles.remCharts}>
              <div className={styles.remChart}>
                <ChartPanel title="趋势图" />
              </div>
              <div className={styles.remChart}>
                <ChartPanel title="分布图" data={[30, 45, 25, 60, 35, 50]} />
              </div>
            </div>
            <div className={styles.remTable}>
              <DataTable title="详细数据" />
            </div>
          </div>
          <div className={styles.demoTip}>
            调整浏览器窗口大小，观察看板内容的等比缩放效果
          </div>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>rem</strong>（root em）是相对于根元素 &lt;html&gt; 字体大小的单位。
              当 html 的 font-size 为 100px 时，1rem = 100px。
            </p>
            <p style={{ marginTop: 12 }}>
              通过 JavaScript 动态计算并设置根字体大小，使所有使用 rem 单位的元素按比例缩放，
              从而实现不同屏幕尺寸下的等比适配。
            </p>
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <Formula>
              根字体大小 = (当前视口宽度 / 设计稿宽度) × 基准字体大小
            </Formula>
            <p style={{ marginTop: 12 }}>
              例如：设计稿宽度 1920px，基准字体 100px，当前视口 1440px
            </p>
            <Formula>
              根字体大小 = (1440 / 1920) × 100 = 75px
            </Formula>
          </PrincipleCard>

          <PrincipleCard title="实现步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>确定设计稿尺寸和基准字体</div>
                  <div className={styles.stepDesc}>
                    通常设计稿宽度为 1920px（大屏）或 750px（移动端），基准字体建议设为 100px 便于计算
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>编写 JS 动态计算函数</div>
                  <div className={styles.stepDesc}>
                    根据当前视口宽度与设计稿宽度的比例，动态设置 html 的 font-size
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>CSS 中使用 rem 单位</div>
                  <div className={styles.stepDesc}>
                    将设计稿中的 px 值除以基准字体（100），得到 rem 值。如 192px → 1.92rem
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="JavaScript 代码">
            <CodeBlock code={jsCode} language="javascript" title="setRemUnit.js" />
          </PrincipleCard>

          <PrincipleCard title="CSS 代码示例">
            <CodeBlock code={cssCode} language="css" title="dashboard.css" />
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
