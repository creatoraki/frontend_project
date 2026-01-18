import { useState, useEffect } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard, Formula } from '../../components/Teaching'
import { VwVhDashboard } from '../../components/Dashboard'
import styles from './VwVhSolution.module.css'

const cssCode = `/* 设计稿宽度 1920px，高度 1080px */
/* 宽度相关使用 vw：192px → (192 / 1920) × 100 = 10vw */
/* 高度相关使用 vh：108px → (108 / 1080) × 100 = 10vh */

.dashboard {
  padding: 2vw;  /* 相对于视口宽度 */
}

.title {
  font-size: 2.5vw;  /* 字体大小随视口宽度缩放 */
  margin-bottom: 0.5vh;  /* 间距随视口高度缩放 */
}

.statsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5vw;
  margin-bottom: 2vh;
}

.statCard {
  padding: 1.5vw;
  min-height: 12vh;  /* 高度使用 vh */
}

.chartCard {
  min-height: 30vh;  /* 图表高度随视口高度缩放 */
}`

const prosConsData = {
  pros: [
    '纯 CSS 实现，无需 JavaScript，性能最优',
    '实时响应视口变化，无延迟',
    '代码简洁，易于理解和维护',
    '同时支持宽度和高度的缩放（vw + vh）',
  ],
  cons: [
    '所有尺寸相对于视口，难以控制最小/最大值',
    '在极端尺寸下可能出现过大或过小的问题',
    '需要手动计算 vw/vh 值，开发效率较低',
    '第三方组件库（如 Ant Design）不支持 vw/vh 缩放，需要大量样式覆盖',
    '横竖屏切换时可能需要特殊处理',
    '在有固定菜单/导航条的布局中效果不佳：vw/vh 相对于整个视口，但内容区域被菜单占据，导致缩放比例不准确',
    '文字可能不清晰：vw 计算出的 font-size 常为小数（如 15.234px），浏览器渲染时可能产生模糊；极端屏幕下字体过大或过小',
  ],
  bestFor: '使用原生 HTML/CSS 开发的全屏展示页面、Landing Page、简单的大屏看板',
  notFor: '使用第三方组件库的项目、需要精确控制的复杂布局、移动端横竖屏适配、有固定侧边栏/顶部导航的后台管理系统、对文字清晰度要求高的阅读类/文档类项目',
}

export default function VwVhSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [viewportInfo, setViewportInfo] = useState({
    vwPixels: 0,
    vhPixels: 0,
    viewportWidth: 0,
    viewportHeight: 0
  })

  useEffect(() => {
    const updateViewportInfo = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      setViewportInfo({
        vwPixels: width / 100,
        vhPixels: height / 100,
        viewportWidth: width,
        viewportHeight: height
      })
    }

    updateViewportInfo()
    window.addEventListener('resize', updateViewportInfo)
    return () => window.removeEventListener('resize', updateViewportInfo)
  }, [])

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
          { key: 'scenarios', label: '适用场景' },
          { key: 'analysis', label: '优劣分析' },
        ]}
        activeKey={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'demo' && (
        <div className={styles.demoContainer}>
          <div className={styles.demoHeader}>
            <span className={styles.demoTitle}>数据看板 Demo（纯 vw/vh 实现）</span>
          </div>

          {/* 纯 vw/vh 方案：所有尺寸使用视口单位 */}
          <div className={styles.vwvhContainer}>
            <VwVhDashboard />
          </div>

          <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(79, 195, 247, 0.1)', border: '1px solid rgba(79, 195, 247, 0.3)', borderRadius: 8 }}>
            <div style={{ fontSize: 14, color: 'var(--text-primary)', marginBottom: 8, fontWeight: 500 }}>
              当前视口单位换算：
            </div>
            <div style={{ display: 'flex', gap: 24, fontSize: 13, color: 'var(--text-secondary)' }}>
              <div>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>1vw</span> = {viewportInfo.vwPixels.toFixed(2)}px
                <span style={{ marginLeft: 8, opacity: 0.7 }}>(视口宽度: {viewportInfo.viewportWidth}px)</span>
              </div>
              <div>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>1vh</span> = {viewportInfo.vhPixels.toFixed(2)}px
                <span style={{ marginLeft: 8, opacity: 0.7 }}>(视口高度: {viewportInfo.viewportHeight}px)</span>
              </div>
            </div>
          </div>

          <p style={{ marginTop: 12, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察看板内容的等比缩放效果（纯 CSS 实现，无 JavaScript）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>vw</strong>（viewport width）：1vw = 视口宽度的 1%<br />
              <strong>vh</strong>（viewport height）：1vh = 视口高度的 1%
            </p>
            <p style={{ marginTop: 12 }}>
              视口单位直接相对于浏览器窗口大小，纯 CSS 实现，无需 JavaScript。
              可以同时根据宽度和高度进行缩放。
            </p>
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <Formula>
              vw 值 = (设计稿尺寸 / 设计稿宽度) × 100
            </Formula>
            <Formula>
              vh 值 = (设计稿尺寸 / 设计稿高度) × 100
            </Formula>
            <p style={{ marginTop: 12 }}>
              例如：设计稿 1920×1080，元素宽度 192px，高度 108px
            </p>
            <Formula>
              宽度 = (192 / 1920) × 100 = 10vw
            </Formula>
            <Formula>
              高度 = (108 / 1080) × 100 = 10vh
            </Formula>
          </PrincipleCard>

          <PrincipleCard title="实现步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>确定设计稿尺寸</div>
                  <div className={styles.stepDesc}>
                    PC 端通常 1920×1080，移动端通常 750×1334
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>计算 vw/vh 值</div>
                  <div className={styles.stepDesc}>
                    宽度相关用 vw，高度相关用 vh，将 px 值除以设计稿尺寸再乘以 100
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>CSS 中使用 vw/vh 单位</div>
                  <div className={styles.stepDesc}>
                    直接在 CSS 中使用计算好的 vw/vh 值，无需 JavaScript
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="第三方组件库兼容性">
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: 'var(--accent-orange)' }}>⚠️ 重要提示：</strong>
              Ant Design、Element UI 等组件库不支持 vw/vh 缩放，原因与 rem 方案相同：
            </p>
            <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
              <li>组件使用固定 px 单位，无法响应视口单位的变化</li>
              <li>部分样式通过 JavaScript 动态计算，无法通过 CSS 覆盖</li>
              <li>强制覆盖样式维护成本极高且容易出问题</li>
            </ul>
            <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              <strong>建议：</strong>vw/vh 方案最适合使用原生 HTML/CSS 开发的项目。
              如果必须使用组件库，建议改用 transform: scale() 方案。
            </p>
          </PrincipleCard>

          <PrincipleCard title="文字渲染问题">
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: 'var(--accent-orange)' }}>⚠️ 注意：</strong>
              vw/vh 方案可能导致文字渲染不清晰：
            </p>
            <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
              <li><strong>非整数像素值：</strong>vw 计算出的 font-size 经常是小数（如 15.234px），浏览器在渲染时可能产生模糊或锯齿</li>
              <li><strong>极端尺寸问题：</strong>小屏幕上字体可能小于 12px 难以阅读，超大屏幕上字体可能过大影响体验</li>
              <li><strong>缺少统一控制：</strong>与 rem 方案不同，vw/vh 没有统一的根字体大小控制点，难以全局调整</li>
            </ul>
            <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              <strong>解决方案：</strong>可以使用 CSS clamp() 函数限制字体大小范围，如：
              <code style={{ display: 'block', marginTop: 8, padding: '8px 12px', background: 'var(--bg-tertiary)', borderRadius: 4 }}>
                font-size: clamp(14px, 1.5vw, 24px);
              </code>
              这样可以确保字体在 14px 到 24px 之间，避免过大或过小。
            </p>
          </PrincipleCard>

          <PrincipleCard title="CSS 代码示例">
            <CodeBlock code={cssCode} language="css" title="dashboard.css" />
            <p style={{ marginTop: 16, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong>关键点：</strong>宽度相关属性使用 vw，高度相关属性使用 vh。
              纯 CSS 实现，无需 JavaScript，但组件库需要大量样式覆盖（不推荐）。
            </p>
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="最佳适用场景">
            <div className={styles.scenarioGrid}>
              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🌐</div>
                <h3 className={styles.scenarioTitle}>全屏展示页面</h3>
                <p className={styles.scenarioDesc}>
                  使用原生 HTML/CSS 开发的 Landing Page、产品介绍页等，需要在不同屏幕上保持视觉比例。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 原生开发</div>
                  <div className={styles.featureTag}>✓ 全屏展示</div>
                  <div className={styles.featureTag}>✓ 纯 CSS</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📺</div>
                <h3 className={styles.scenarioTitle}>简单的大屏看板</h3>
                <p className={styles.scenarioDesc}>
                  内容较少、布局简单的数据看板，使用原生 DOM 或 Canvas 开发，需要同时响应宽高变化。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 布局简单</div>
                  <div className={styles.featureTag}>✓ 宽高缩放</div>
                  <div className={styles.featureTag}>✓ 无 JS</div>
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
                    Ant Design、Element UI 等组件库使用固定 px 单位，不支持 vw/vh 缩放。
                    与 rem 方案相同，强制覆盖样式维护成本极高。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>有固定菜单/导航条的布局</h4>
                  <p className={styles.notSuitableDesc}>
                    vw/vh 相对于整个浏览器视口，但实际内容区域被左侧菜单、顶部导航条占据。
                    例如：100vw 包含了侧边栏宽度，100vh 包含了顶栏高度，导致内容区域的缩放比例不准确。
                    这种情况建议使用容器查询（Container Query）或 transform: scale() 方案。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>需要精确控制的复杂布局</h4>
                  <p className={styles.notSuitableDesc}>
                    vw/vh 完全相对于视口，难以设置最小/最大值。在极端尺寸下可能出现过大或过小的问题。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>移动端横竖屏适配</h4>
                  <p className={styles.notSuitableDesc}>
                    横竖屏切换时视口宽高互换，vw/vh 值会发生剧烈变化，需要额外处理。
                    建议使用 rem 方案或响应式布局。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>对文字清晰度要求高的项目</h4>
                  <p className={styles.notSuitableDesc}>
                    vw 计算出的字体大小常为小数像素值，可能导致文字模糊或锯齿。
                    对于阅读类、文档类、后台管理系统等对文字清晰度要求高的项目，建议使用固定 px 或 rem 方案配合 clamp() 函数。
                  </p>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="方案选择建议">
            <div className={styles.suggestionBox}>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 vw/vh 方案</div>
                <div className={styles.suggestionContent}>
                  原生 HTML/CSS 开发 + 全屏展示 + 需要纯 CSS 实现
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 rem 方案</div>
                <div className={styles.suggestionContent}>
                  原生开发 + 只需根据宽度缩放 + 需要 JS 动态控制
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 scale 方案</div>
                <div className={styles.suggestionContent}>
                  使用组件库 + 需要等比缩放（整体缩放容器）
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
