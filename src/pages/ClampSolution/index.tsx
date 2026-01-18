import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { ClampDashboard, ClampDemo } from '../../components/Dashboard'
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

/* 示例：clamp(16px, 4vw, 32px) */
/* 视口宽度 320px：4vw = 12.8px < 16px，使用 16px */
/* 视口宽度 600px：4vw = 24px，在范围内，使用 24px */
/* 视口宽度 1000px：4vw = 40px > 32px，使用 32px */`

const advancedCode = `/* 结合 vw 和 rem 实现流式排版 */
.fluid-text {
  /* 最小 14px，最大 24px，中间根据视口宽度流式变化 */
  font-size: clamp(0.875rem, 0.5rem + 2vw, 1.5rem);
}

.responsive-spacing {
  /* 间距随视口变化，但有上下限 */
  margin: clamp(1rem, 3vw, 3rem) 0;
  padding: clamp(0.5rem, 2vw, 2rem);
}

.adaptive-grid {
  /* 网格列宽自适应，但保持可读性 */
  grid-template-columns: repeat(auto-fit, minmax(clamp(200px, 30vw, 400px), 1fr));
}`

const scenariosCode = `/* Clamp 实际应用场景 */

/* 1. 响应式字体大小 */
h1 {
  font-size: clamp(24px, 4vw, 48px);
}

h2 {
  font-size: clamp(20px, 3vw, 36px);
}

p {
  font-size: clamp(14px, 1.5vw, 18px);
}

/* 2. 响应式容器宽度 */
.container {
  width: clamp(300px, 90%, 1200px);
  margin: 0 auto;
}

/* 3. 响应式间距 */
.section {
  padding: clamp(20px, 5vw, 80px) clamp(16px, 4vw, 60px);
  margin-bottom: clamp(30px, 6vw, 100px);
}

/* 4. 响应式圆角 */
.card {
  border-radius: clamp(8px, 1.5vw, 20px);
}

/* 5. 响应式 Gap */
.grid {
  gap: clamp(12px, 2vw, 32px);
}

/* 6. 响应式行高 */
.text {
  line-height: clamp(1.4, 1.5, 1.8);
}

/* 7. 组合使用 */
.responsive-card {
  width: clamp(250px, 40vw, 500px);
  padding: clamp(16px, 3vw, 40px);
  font-size: clamp(14px, 1.8vw, 20px);
  border-radius: clamp(8px, 1.2vw, 16px);
  gap: clamp(10px, 1.5vw, 24px);
}`

const prosConsData = {
  pros: [
    '纯 CSS 实现，无需 JavaScript',
    '平滑缩放，无断点跳跃',
    '自动限制最小/最大值，避免极端情况',
    '代码简洁，易于理解和维护',
  ],
  cons: [
    '浏览器兼容性要求较高（IE 不支持）',
    '调试时需要测试多个视口尺寸',
    '复杂的 clamp 表达式可能难以理解',
    '无法实现复杂的响应式逻辑',
  ],
  bestFor: '流式排版、响应式字体、自适应间距、渐进式布局',
  notFor: '需要精确断点控制的布局、需要支持 IE 的项目',
}

export default function ClampSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [showValues, setShowValues] = useState(false)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>clamp() 方案</h1>
        <p className={styles.subtitle}>CSS clamp() 函数实现流式缩放，在最小值和最大值之间平滑过渡</p>
      </div>

      <Tabs
        items={[
          { key: 'demo', label: '效果演示' },
          { key: 'code', label: '代码示例' },
          { key: 'scenarios', label: '使用场景' },
          { key: 'principle', label: '原理讲解' },
          { key: 'analysis', label: '优劣分析' },
        ]}
        activeKey={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'demo' && (
        <div className={styles.demoContainer}>
          <div className={styles.demoHeader}>
            <span className={styles.demoTitle}>Clamp 流式布局 Demo（所有尺寸使用 clamp()）</span>
            <div className={styles.valueToggle}>
              <label className={styles.toggleLabel}>
                <input
                  type="checkbox"
                  checked={showValues}
                  onChange={(e) => setShowValues(e.target.checked)}
                  className={styles.toggleInput}
                />
                <span className={styles.toggleSlider}></span>
                <span className={styles.toggleText}>显示 clamp 值</span>
              </label>
            </div>
          </div>
          <div className={styles.clampWrapper}>
            <ClampDemo showValues={showValues} />
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察所有尺寸（字体、间距、圆角、gap）的平滑变化，无断点跳跃。
          </p>
        </div>
      )}

      {activeTab === 'code' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="1. Clamp 基础语法">
            <CodeBlock code={basicCode} language="css" title="基础用法" />
          </PrincipleCard>

          <PrincipleCard title="2. 计算逻辑">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              clamp() 函数等价于 <code>max(MIN, min(VAL, MAX))</code>，会在三个值中选择合适的值。
            </p>
            <CodeBlock code={formulaCode} language="css" title="计算公式" />
          </PrincipleCard>

          <PrincipleCard title="3. 高级用法">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              结合 vw、vh、rem 等单位，实现更灵活的响应式设计。
            </p>
            <CodeBlock code={advancedCode} language="css" title="高级示例" />
          </PrincipleCard>

          <PrincipleCard title="4. 实际应用场景">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              clamp() 可以应用于几乎所有 CSS 数值属性，实现平滑的响应式效果。
            </p>
            <CodeBlock code={scenariosCode} language="css" title="应用场景" />
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="Clamp 最佳使用场景">
            <div className={styles.scenarioList}>
              <div className={styles.scenario}>
                <div className={styles.scenarioTitle}>✅ 最适合使用 Clamp</div>
                <ul className={styles.scenarioItems}>
                  <li><strong>流式排版</strong> - 字体大小随视口平滑变化，保持可读性</li>
                  <li><strong>响应式间距</strong> - padding、margin 自动调整，无需断点</li>
                  <li><strong>容器宽度</strong> - 在最小和最大宽度之间流式变化</li>
                  <li><strong>圆角大小</strong> - border-radius 随容器大小调整</li>
                  <li><strong>网格间距</strong> - gap 值动态变化，保持视觉平衡</li>
                  <li><strong>行高</strong> - line-height 随字体大小调整</li>
                  <li><strong>图标大小</strong> - 图标尺寸随容器缩放</li>
                </ul>
              </div>

              <div className={styles.scenario}>
                <div className={styles.scenarioTitle}>⚠️ 需要注意的场景</div>
                <ul className={styles.scenarioItems}>
                  <li><strong>浏览器兼容性</strong> - IE 不支持，需要 fallback</li>
                  <li><strong>复杂计算</strong> - 过于复杂的 clamp 表达式难以维护</li>
                  <li><strong>精确断点</strong> - 需要精确控制断点时，媒体查询更合适</li>
                  <li><strong>性能考虑</strong> - 大量使用 clamp 可能影响渲染性能</li>
                </ul>
              </div>

              <div className={styles.scenario}>
                <div className={styles.scenarioTitle}>🔄 Clamp vs 其他方案</div>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th>特性</th>
                      <th>Clamp</th>
                      <th>Media Query</th>
                      <th>vw/vh</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>平滑过渡</td>
                      <td>✅ 完全平滑</td>
                      <td>❌ 断点跳跃</td>
                      <td>✅ 平滑但无限制</td>
                    </tr>
                    <tr>
                      <td>最小/最大值</td>
                      <td>✅ 自动限制</td>
                      <td>✅ 手动控制</td>
                      <td>❌ 无限制</td>
                    </tr>
                    <tr>
                      <td>代码简洁</td>
                      <td>✅ 一行代码</td>
                      <td>❌ 多个断点</td>
                      <td>✅ 简洁</td>
                    </tr>
                    <tr>
                      <td>浏览器支持</td>
                      <td>⚠️ 现代浏览器</td>
                      <td>✅ 全部支持</td>
                      <td>✅ 全部支持</td>
                    </tr>
                    <tr>
                      <td>精确控制</td>
                      <td>⚠️ 较难精确</td>
                      <td>✅ 完全精确</td>
                      <td>❌ 无法精确</td>
                    </tr>
                    <tr>
                      <td>维护成本</td>
                      <td>✅ 低</td>
                      <td>⚠️ 中等</td>
                      <td>✅ 低</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>clamp()</strong> 函数接受三个参数：最小值、首选值、最大值。
              它会在最小值和最大值之间选择一个合适的值。
            </p>
            <p style={{ marginTop: 12 }}>
              语法：<code>clamp(MIN, VAL, MAX)</code>
            </p>
            <p style={{ marginTop: 12 }}>
              当首选值在范围内时使用首选值，超出范围时使用边界值，
              从而实现平滑的响应式效果。
            </p>
          </PrincipleCard>

          <PrincipleCard title="计算逻辑">
            <CodeBlock code={formulaCode} language="css" title="clamp-logic.css" />
          </PrincipleCard>

          <PrincipleCard title="实现步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>确定尺寸范围</div>
                  <div className={styles.stepDesc}>
                    为每个属性确定合理的最小值和最大值
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>选择首选值</div>
                  <div className={styles.stepDesc}>
                    通常使用 vw、vh 或百分比作为首选值，实现流式变化
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>应用 clamp() 函数</div>
                  <div className={styles.stepDesc}>
                    在 CSS 中使用 clamp() 替代固定值或 media query
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="基础用法">
            <CodeBlock code={basicCode} language="css" title="basic-usage.css" />
          </PrincipleCard>

          <PrincipleCard title="高级用法">
            <CodeBlock code={advancedCode} language="css" title="advanced-usage.css" />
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
