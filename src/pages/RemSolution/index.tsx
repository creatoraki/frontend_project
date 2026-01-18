import { useState, useEffect, useRef } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard, Formula } from '../../components/Teaching'
import { RemDashboard } from '../../components/Dashboard'
import styles from './RemSolution.module.css'

const jsCode = `// React 组件中使用 rem 方案
import { useState, useEffect, useRef } from 'react'

export default function RemSolution() {
  const [htmlFontSize, setHtmlFontSize] = useState(16)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateRemBase = () => {
      const designWidth = 1920  // 设计稿宽度
      const baseFontSize = 16   // 基准字体大小（16px 更适合 PC 端）

      // 使用 ref 获取容器元素
      const container = containerRef.current
      if (!container) return

      // 获取容器的实际宽度
      const containerWidth = container.clientWidth

      // 根据宽度计算缩放比例
      const scale = containerWidth / designWidth

      const newFontSize = baseFontSize * scale
      setHtmlFontSize(newFontSize)

      // 关键：设置到 html 根元素上，这样 rem 单位才能生效
      document.documentElement.style.fontSize = \`\${newFontSize}px\`
    }

    // 使用 ResizeObserver 监听容器尺寸变化
    const container = containerRef.current
    if (!container) return

    const resizeObserver = new ResizeObserver(updateRemBase)
    resizeObserver.observe(container)

    updateRemBase()

    return () => {
      resizeObserver.disconnect()
      // 清理时恢复默认字体大小
      document.documentElement.style.fontSize = ''
    }
  }, [])

  return (
    <div ref={containerRef} className="remContainer">
      <Dashboard />
    </div>
  )
}`

const cssCode = `/* 所有尺寸使用 rem 单位（相对于 html 根元素的 font-size）
 * 通过 JavaScript 动态设置 document.documentElement.style.fontSize
 * 使所有 rem 单位的元素随根字体大小等比缩放
 */
.remDashboard {
  padding: 1.5rem;
}

.header {
  margin-bottom: 2rem;
}

.title {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 0.875rem;
  color: #666;
}

/* 统计卡片网格 - 固定 4 列 */
.statsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.statCard {
  padding: 1.5rem;
}

/* 内容网格 - 固定 3 列 */
.contentGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

/* 图片容器 */
.imageGrid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.svgWrapper {
  width: 100%;
  height: 12.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 覆盖 Ant Design 组件的固定尺寸，确保所有文字、数字、高度都使用 rem */
.remDashboard :global(.ant-card) {
  min-width: 0 !important;
  font-size: 1rem !important;
  height: auto !important;
  min-height: 0 !important;
}

/* 统计组件的标题和数值 */
.remDashboard :global(.ant-statistic) {
  min-width: 0 !important;
  height: auto !important;
}

.remDashboard :global(.ant-statistic-title) {
  font-size: 0.875rem !important;
  line-height: 1.5 !important;
}

.remDashboard :global(.ant-statistic-content) {
  font-size: 1.5rem !important;
  line-height: 1.5 !important;
}

.remDashboard :global(.ant-statistic-content-value) {
  font-size: 1.5rem !important;
}

/* 统计组件的前缀和后缀（如图标、货币符号） */
.remDashboard :global(.ant-statistic-content-prefix),
.remDashboard :global(.ant-statistic-content-suffix) {
  font-size: 1.2rem !important;
}

/* 所有图标 */
.remDashboard :global(.anticon) {
  font-size: 1rem !important;
}

/* 卡片标题和内容 - 移除固定高度限制 */
.remDashboard :global(.ant-card-head) {
  padding: 1rem 1.25rem !important;
  min-height: auto !important;
  height: auto !important;
}

.remDashboard :global(.ant-card-head-title) {
  font-size: 1rem !important;
  line-height: 1.5 !important;
}

.remDashboard :global(.ant-card-body) {
  padding: 1.25rem !important;
  font-size: 0.875rem !important;
  height: auto !important;
  min-height: 0 !important;
}

/* 表格文字和高度 */
.remDashboard :global(.ant-table) {
  font-size: 0.875rem !important;
}

.remDashboard :global(.ant-table-thead > tr > th) {
  padding: 0.75rem !important;
  font-size: 0.875rem !important;
  height: auto !important;
}

.remDashboard :global(.ant-table-tbody > tr > td) {
  padding: 0.75rem !important;
  font-size: 0.875rem !important;
  height: auto !important;
}

.remDashboard :global(.ant-table-tbody > tr) {
  height: auto !important;
}

/* 进度条文字和高度 */
.remDashboard :global(.ant-progress-text) {
  font-size: 0.875rem !important;
}

.remDashboard :global(.ant-progress-inner) {
  height: 0.5rem !important;
}

/* 标签文字和高度 */
.remDashboard :global(.ant-tag) {
  font-size: 0.75rem !important;
  padding: 0.125rem 0.5rem !important;
  line-height: 1.5 !important;
  height: auto !important;
}`

const prosConsData = {
  pros: [
    '等比例缩放，设计稿还原度极高，适合需要精确还原视觉效果的场景',
    '兼容性好，支持所有现代浏览器和 IE9+',
    '计算简单，只需一次 JS 计算，后续所有元素自动响应',
    '代码维护成本低，修改设计稿宽度只需调整一个参数',
  ],
  cons: [
    '依赖 JavaScript，禁用 JS 后失效',
    '字体也会等比缩放，小屏幕下可能过小影响阅读体验',
    '无法针对不同屏幕做差异化布局，只能等比缩放',
    '第三方组件库（如 Ant Design）不支持 rem 缩放，需要大量样式覆盖或使用原生元素',
    '页面加载时可能有短暂的样式闪烁（FOUC）',
    '只根据宽度计算，不适合需要同时响应宽高变化的场景',
  ],
  bestFor: '使用原生 HTML/CSS 开发的移动端 H5 页面、大屏数据看板、小游戏等需要精确还原设计稿的场景',
  notFor: '使用第三方组件库的项目、需要响应式布局的复杂应用、内容型网站、管理后台系统',
}

export default function RemSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [htmlFontSize, setHtmlFontSize] = useState(16)
  const containerRef = useRef<HTMLDivElement>(null)

  // 模拟 rem 方案：根据容器宽度动态设置 html 根字体大小
  useEffect(() => {
    const updateRemBase = () => {
      const designWidth = 1920
      const baseFontSize = 16  // 降低基准字体，避免页面元素过大

      // 使用 ref 获取容器元素
      const container = containerRef.current
      if (!container) return

      // 获取容器的实际宽度
      const containerWidth = container.clientWidth

      // 根据宽度计算缩放比例
      const scale = containerWidth / designWidth

      const newFontSize = baseFontSize * scale
      setHtmlFontSize(newFontSize)

      // 设置到 html 根元素上，这样 rem 单位才能生效
      document.documentElement.style.fontSize = `${newFontSize}px`
    }

    // 使用 ResizeObserver 监听容器尺寸变化
    const container = containerRef.current
    if (!container) return

    const resizeObserver = new ResizeObserver(updateRemBase)
    resizeObserver.observe(container)

    updateRemBase()

    return () => {
      resizeObserver.disconnect()
      // 清理时恢复默认字体大小
      document.documentElement.style.fontSize = ''
    }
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
          { key: 'scenarios', label: '适用场景' },
          { key: 'analysis', label: '优劣分析' },
        ]}
        activeKey={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'demo' && (
        <div className={styles.demoContainer}>
          <div className={styles.demoHeader}>
            <span className={styles.demoTitle}>数据看板 Demo（纯 rem 实现）</span>
            <div className={styles.demoInfo}>
              <span className={styles.infoLabel}>当前根字体大小:</span>
              <span className={styles.infoValue}>{htmlFontSize.toFixed(2)}px</span>
            </div>
          </div>

          {/* 纯 rem 方案：通过设置容器的 font-size 来模拟 html 根字体大小 */}
          <div ref={containerRef} className={styles.remContainer} style={{ fontSize: `${htmlFontSize}px` }}>
            <RemDashboard />
          </div>

          <div className={styles.demoTip}>
            调整浏览器窗口大小，观察根字体大小的变化以及所有使用 rem 单位的元素如何等比缩放
          </div>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>rem</strong>（root em）是相对于根元素 &lt;html&gt; 字体大小的单位。
              通过 JavaScript 动态设置 <code>document.documentElement.style.fontSize</code>，
              使所有使用 rem 单位的元素按比例缩放。
            </p>
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <Formula>
              根字体大小 = (当前视口宽度 / 设计稿宽度) × 基准字体大小
            </Formula>
            <p style={{ marginTop: 12 }}>
              例如：设计稿宽度 1920px，基准字体 16px，当前视口 1440px
            </p>
            <Formula>
              根字体大小 = (1440 / 1920) × 16 = 12px
            </Formula>
          </PrincipleCard>

          <PrincipleCard title="实现步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>确定设计稿尺寸和基准字体</div>
                  <div className={styles.stepDesc}>
                    PC 端通常 1920px/16px，移动端通常 750px/75px
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>动态设置根字体大小</div>
                  <div className={styles.stepDesc}>
                    使用 JavaScript 根据视口宽度计算并设置 document.documentElement.style.fontSize
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>CSS 中使用 rem 单位</div>
                  <div className={styles.stepDesc}>
                    将设计稿 px 值除以基准字体得到 rem 值，如 32px ÷ 16 = 2rem
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="第三方组件库兼容性">
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: 'var(--accent-orange)' }}>⚠️ 重要提示：</strong>
              Ant Design、Element UI 等组件库不支持 rem 缩放，原因如下：
            </p>
            <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
              <li>组件使用固定 px 单位，很多尺寸是硬编码的（如按钮高度 32px）</li>
              <li>部分样式通过 JavaScript 动态计算，无法通过 CSS 覆盖</li>
              <li>即使用 !important 强制覆盖，也需要覆盖大量样式，维护成本高</li>
            </ul>
            <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              <strong>建议：</strong>rem 方案最适合使用原生 HTML/CSS 开发的项目。
              如果必须使用组件库，建议改用 transform: scale() 方案或响应式布局方案。
            </p>
          </PrincipleCard>

          <PrincipleCard title="React 实现代码">
            <CodeBlock code={jsCode} language="javascript" title="RemSolution.tsx" />
            <p style={{ marginTop: 16, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong>关键点：</strong>通过 <code>document.documentElement.style.fontSize</code> 设置根元素字体大小，
              使 rem 单位生效。清理时恢复默认值避免影响其他页面。
            </p>
          </PrincipleCard>

          <PrincipleCard title="CSS 样式代码">
            <CodeBlock code={cssCode} language="css" title="RemDashboard.module.css" />
            <p style={{ marginTop: 16, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong>关键点：</strong>所有尺寸统一使用 rem 单位。
              如使用组件库，需用 :global() 和 !important 覆盖默认样式（维护成本高，不推荐）。
            </p>
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="最佳适用场景">
            <div className={styles.scenarioGrid}>
              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📱</div>
                <h3 className={styles.scenarioTitle}>移动端 H5 页面</h3>
                <p className={styles.scenarioDesc}>
                  使用原生 HTML/CSS 开发的活动页、营销页、H5 游戏等，需要在不同手机屏幕上等比例还原设计稿。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 原生开发</div>
                  <div className={styles.featureTag}>✓ 固定设计稿</div>
                  <div className={styles.featureTag}>✓ 等比缩放</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🖥️</div>
                <h3 className={styles.scenarioTitle}>大屏数据看板</h3>
                <p className={styles.scenarioDesc}>
                  企业数据可视化大屏，通常使用 Canvas、SVG 或原生 DOM 开发，需要在不同分辨率显示器上保持视觉一致性。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 全屏展示</div>
                  <div className={styles.featureTag}>✓ 精确还原</div>
                  <div className={styles.featureTag}>✓ 无滚动</div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="不适用场景">
            <div className={styles.notSuitableList}>
              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>使用第三方组件库的项目</h4>
                  <p className={styles.notSuitableDesc}>
                    Ant Design、Element UI、Material-UI 等组件库使用固定 px 单位，不支持 rem 缩放。
                    强制覆盖样式维护成本极高且容易出问题。建议使用 transform: scale() 或响应式布局方案。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>需要响应式布局的应用</h4>
                  <p className={styles.notSuitableDesc}>
                    如果页面需要在不同屏幕下展示不同布局（PC 3列、平板 2列、手机 1列），
                    应该使用媒体查询、Grid、Flexbox 等响应式方案，而不是等比缩放。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>内容型网站和管理后台</h4>
                  <p className={styles.notSuitableDesc}>
                    博客、新闻网站、管理后台等需要保持固定字体大小以便阅读，
                    字体随屏幕等比缩放会影响用户体验。
                  </p>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="方案选择建议">
            <div className={styles.suggestionBox}>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 rem 方案</div>
                <div className={styles.suggestionContent}>
                  原生 HTML/CSS 开发 + 固定宽度设计稿 + 需要等比缩放
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 scale 方案</div>
                <div className={styles.suggestionContent}>
                  使用组件库 + 需要等比缩放（整体缩放容器，无需修改组件样式）
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择响应式方案</div>
                <div className={styles.suggestionContent}>
                  需要不同屏幕展示不同布局 + 保持固定字体大小
                </div>
              </div>
            </div>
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
