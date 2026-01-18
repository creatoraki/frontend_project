import { useState, useEffect, useRef } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard, Formula } from '../../components/Teaching'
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
import styles from './ScaleSolution.module.css'

const jsCode = `function setScale() {
  const designWidth = 1920;
  const designHeight = 1080;
  const container = document.getElementById('dashboard');

  const scaleX = window.innerWidth / designWidth;
  const scaleY = window.innerHeight / designHeight;

  // 方案1: 保持比例，可能留白
  const scale = Math.min(scaleX, scaleY);
  container.style.transform = \`scale(\${scale})\`;

  // 方案2: 铺满屏幕，可能变形
  // container.style.transform = \`scale(\${scaleX}, \${scaleY})\`;

  // 方案3: 宽度铺满，高度滚动
  // container.style.transform = \`scale(\${scaleX})\`;
}

window.addEventListener('resize', setScale);
setScale();`

const cssCode = `/* 容器样式 */
.dashboard-container {
  width: 1920px;
  height: 1080px;
  transform-origin: left top;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) scale(var(--scale));
}

/* 内部元素使用设计稿原始尺寸 */
.stat-card {
  width: 450px;
  height: 160px;
  padding: 24px;
  border-radius: 12px;
}

.stat-value {
  font-size: 36px;
  font-weight: 600;
}`

const prosConsData = {
  pros: [
    '完美还原设计稿，1:1 开发',
    '开发效率高，无需单位换算',
    '适合固定比例的大屏展示',
    '可选择不同缩放策略（保持比例/铺满/宽度优先）',
  ],
  cons: [
    '缩放后可能模糊（尤其是文字和细线）',
    '事件坐标需要换算处理',
    '无法实现真正的响应式布局',
    '极端宽高比下体验差',
  ],
  bestFor: '数据大屏、展厅展示、固定比例看板、演示Demo',
  notFor: '需要响应式调整的应用、移动端、内容型网站',
}

type ScaleMode = 'contain' | 'cover' | 'width'

export default function ScaleSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [scaleMode, setScaleMode] = useState<ScaleMode>('contain')
  const [scale, setScale] = useState({ x: 1, y: 1, final: 1 })
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateScale = () => {
      if (!wrapperRef.current) return
      const wrapper = wrapperRef.current
      const designWidth = 1920
      const designHeight = 1080

      const scaleX = wrapper.clientWidth / designWidth
      const scaleY = wrapper.clientHeight / designHeight

      let finalScale = 1
      if (scaleMode === 'contain') {
        finalScale = Math.min(scaleX, scaleY)
      } else if (scaleMode === 'cover') {
        finalScale = Math.max(scaleX, scaleY)
      } else {
        finalScale = scaleX
      }

      setScale({ x: scaleX, y: scaleY, final: finalScale })
    }

    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [scaleMode])

  const getTransform = () => {
    if (scaleMode === 'contain' || scaleMode === 'width') {
      return `scale(${scale.final})`
    }
    return `scale(${scale.x}, ${scale.y})`
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>scale 缩放方案</h1>
        <p className={styles.subtitle}>使用 CSS transform scale 对整个容器进行等比缩放，保持设计稿原始尺寸开发</p>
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
            <span className={styles.demoTitle}>数据看板 Demo（scale 实现）</span>
            <div className={styles.demoActions}>
              <span className={styles.actionBtn}>
                缩放比例: {scale.final.toFixed(3)}
              </span>
              <div className={styles.modeSelector}>
                <button
                  className={`${styles.modeBtn} ${scaleMode === 'contain' ? styles.active : ''}`}
                  onClick={() => setScaleMode('contain')}
                >
                  保持比例
                </button>
                <button
                  className={`${styles.modeBtn} ${scaleMode === 'cover' ? styles.active : ''}`}
                  onClick={() => setScaleMode('cover')}
                >
                  铺满屏幕
                </button>
                <button
                  className={`${styles.modeBtn} ${scaleMode === 'width' ? styles.active : ''}`}
                  onClick={() => setScaleMode('width')}
                >
                  宽度优先
                </button>
              </div>
            </div>
          </div>
          <div className={styles.scaleWrapper} ref={wrapperRef}>
            <div
              className={styles.scaleDashboard}
              style={{ transform: getTransform() }}
            >
              <div className={styles.scaleStats}>
                <div className={styles.scaleStatCard}>
                  <div className={styles.scaleStatTitle}>总用户数</div>
                  <div className={styles.scaleStatValue}>128,456</div>
                </div>
                <div className={styles.scaleStatCard}>
                  <div className={styles.scaleStatTitle}>活跃用户</div>
                  <div className={styles.scaleStatValue}>45,678</div>
                </div>
                <div className={styles.scaleStatCard}>
                  <div className={styles.scaleStatTitle}>转化率</div>
                  <div className={styles.scaleStatValue}>23.5%</div>
                </div>
                <div className={styles.scaleStatCard}>
                  <div className={styles.scaleStatTitle}>总收入</div>
                  <div className={styles.scaleStatValue}>¥1.2M</div>
                </div>
              </div>
              <div className={styles.scaleCharts}>
                <div className={styles.scaleChart}>
                  <div className={styles.scaleChartTitle}>趋势图</div>
                  <div className={styles.scaleChartBars}>
                    {[65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95, 70].map((h, i) => (
                      <div key={i} className={styles.scaleBar} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
                <div className={styles.scaleChart}>
                  <div className={styles.scaleChartTitle}>分布图</div>
                  <div className={styles.scaleChartBars}>
                    {[30, 45, 25, 60, 35, 50].map((h, i) => (
                      <div key={i} className={styles.scaleBar} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.scaleTable}>
                <div className={styles.scaleChartTitle}>详细数据</div>
                <p style={{ color: 'rgba(255,255,255,0.6)' }}>设计稿尺寸: 1920 × 1080</p>
              </div>
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：切换不同缩放模式，观察效果差异。调整窗口大小查看缩放效果
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              使用 CSS <strong>transform: scale()</strong> 对整个容器进行等比缩放。
              开发时使用设计稿的原始尺寸（如 1920×1080），通过 JavaScript 计算缩放比例。
            </p>
          </PrincipleCard>

          <PrincipleCard title="三种缩放策略">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>保持比例（contain）</div>
                  <div className={styles.stepDesc}>
                    scale = Math.min(scaleX, scaleY)，内容完整显示，可能有留白
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>铺满屏幕（cover）</div>
                  <div className={styles.stepDesc}>
                    scale(scaleX, scaleY)，铺满整个容器，可能变形
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>宽度优先</div>
                  <div className={styles.stepDesc}>
                    scale = scaleX，宽度铺满，高度可能溢出需滚动
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <Formula>
              scaleX = 实际宽度 / 设计稿宽度
            </Formula>
            <Formula>
              scaleY = 实际高度 / 设计稿高度
            </Formula>
          </PrincipleCard>

          <PrincipleCard title="JavaScript 代码">
            <CodeBlock code={jsCode} language="javascript" title="setScale.js" />
          </PrincipleCard>

          <PrincipleCard title="CSS 代码">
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
