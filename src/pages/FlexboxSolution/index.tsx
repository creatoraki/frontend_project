import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { FlexDashboard, FlexDemo } from '../../components/Dashboard'
import styles from './FlexboxSolution.module.css'

const basicCode = `/* Flexbox 基础用法 */
.container {
  display: flex;
  flex-wrap: wrap;  /* 允许换行 */
  gap: 16px;
}

.item {
  flex: 1 1 200px;  /* grow shrink basis */
}

/* flex: 1 1 200px 等价于: */
/* flex-grow: 1;    有剩余空间时放大 */
/* flex-shrink: 1;  空间不足时缩小 */
/* flex-basis: 200px; 初始大小 */`

const flexGrowCode = `/* flex-grow - 控制元素如何分配剩余空间 */
.container {
  display: flex;
  gap: 16px;
  width: 1000px;
}

.item1 {
  flex: 3 1 40%;  /* flex-grow: 3 - 占 3 份剩余空间 */
}

.item2 {
  flex: 2 1 25%;  /* flex-grow: 2 - 占 2 份剩余空间 */
}

.item3 {
  flex: 1 1 15%;  /* flex-grow: 1 - 占 1 份剩余空间 */
}

/* 剩余空间分配比例 = 3:2:1 */`

const flexBasisCode = `/* flex-basis - 控制元素的初始大小 */

/* 1. 固定宽度 - 不伸缩 */
.sidebar {
  flex: 0 0 180px;  /* 固定 180px，不放大不缩小 */
}

/* 2. 占满整行 */
.full-width {
  flex: 1 1 100%;  /* flex-basis: 100% 占满整行 */
}

/* 3. 自适应内容 */
.auto-size {
  flex: 1 1 auto;  /* 根据内容自动调整 */
}

/* 4. 百分比基础 */
.half {
  flex: 1 1 50%;  /* 初始占 50% */
}`

const flexWrapCode = `/* flex-wrap - 控制换行行为 */
.container {
  display: flex;
  flex-wrap: wrap;  /* 自动换行 */
  gap: 16px;
}

.item {
  flex: 1 1 200px;  /* 最小 200px，不够就换行 */
}

/* 对比：不换行会压缩元素 */
.no-wrap {
  flex-wrap: nowrap;  /* 强制单行，元素会被压缩 */
}`

const alignmentCode = `/* Flexbox 对齐能力 */

/* 主轴对齐 (justify-content) */
.space-between {
  display: flex;
  justify-content: space-between;  /* 两端对齐 */
}

.center {
  display: flex;
  justify-content: center;  /* 居中 */
}

/* 交叉轴对齐 (align-items) */
.stretch {
  display: flex;
  align-items: stretch;  /* 拉伸到相同高度 */
}

.align-center {
  display: flex;
  align-items: center;  /* 垂直居中 */
}

/* 多行对齐 (align-content) */
.multi-line {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;  /* 行从顶部开始 */
}`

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
    '内容驱动：元素大小由内容决定',
    '简单易用，学习成本低',
    '浏览器支持完善（IE10+）',
    '适合一维布局（单行或单列）',
    '强大的对齐和分布能力',
    '自动换行：flex-wrap 自动处理',
  ],
  cons: [
    '复杂的二维布局需要嵌套',
    '不如 Grid 适合复杂网格',
    '精确控制位置较困难',
    '某些场景需要配合媒体查询',
  ],
  bestFor: '导航栏、卡片列表、表单布局、动态内容布局、简单的响应式布局',
  notFor: '复杂的二维网格布局（用 Grid 更合适）、需要精确行列控制的布局',
}

export default function FlexboxSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [showBoundaries, setShowBoundaries] = useState(false)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Flexbox 方案</h1>
        <p className={styles.subtitle}>一维弹性布局，内容驱动，通过 flex-grow/shrink/basis 控制元素伸缩</p>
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
            <span className={styles.demoTitle}>5×5 弹性布局 Demo（纯 Flexbox 实现）</span>
            <div className={styles.boundaryToggle}>
              <label className={styles.toggleLabel}>
                <input
                  type="checkbox"
                  checked={showBoundaries}
                  onChange={(e) => setShowBoundaries(e.target.checked)}
                  className={styles.toggleInput}
                />
                <span className={styles.toggleSlider}></span>
                <span className={styles.toggleText}>显示容器边界</span>
              </label>
            </div>
          </div>
          <div className={styles.flexWrapper}>
            <FlexDemo showBoundaries={showBoundaries} />
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：调整浏览器窗口大小，观察 Flexbox 的动态伸缩和自动换行效果。注意不同 flex-grow 值的元素如何分配剩余空间。
          </p>
        </div>
      )}

      {activeTab === 'code' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="1. Flexbox 基础用法">
            <CodeBlock code={basicCode} language="css" title="基础语法" />
          </PrincipleCard>

          <PrincipleCard title="2. flex-grow - 剩余空间分配">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              flex-grow 控制元素如何分配剩余空间。值越大，占据的剩余空间越多。
            </p>
            <CodeBlock code={flexGrowCode} language="css" title="flex-grow 示例" />
          </PrincipleCard>

          <PrincipleCard title="3. flex-basis - 初始大小控制">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              flex-basis 定义元素的初始大小，可以是固定值、百分比或 auto。
            </p>
            <CodeBlock code={flexBasisCode} language="css" title="flex-basis 示例" />
          </PrincipleCard>

          <PrincipleCard title="4. flex-wrap - 换行控制">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              flex-wrap 控制元素是否换行。wrap 允许换行，nowrap 强制单行。
            </p>
            <CodeBlock code={flexWrapCode} language="css" title="flex-wrap 示例" />
          </PrincipleCard>

          <PrincipleCard title="5. 对齐能力">
            <p style={{ marginBottom: 16, color: '#666', lineHeight: 1.6 }}>
              Flexbox 提供强大的对齐能力：justify-content（主轴）、align-items（交叉轴）、align-content（多行）。
            </p>
            <CodeBlock code={alignmentCode} language="css" title="对齐示例" />
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="Flexbox 最佳使用场景">
            <div className={styles.scenarioList}>
              <div className={styles.scenario}>
                <div className={styles.scenarioTitle}>✅ 适合使用 Flexbox</div>
                <ul className={styles.scenarioItems}>
                  <li><strong>导航栏</strong> - 水平排列的菜单项，自动分配空间</li>
                  <li><strong>卡片列表</strong> - 动态数量的卡片，自动换行</li>
                  <li><strong>表单布局</strong> - 标签和输入框的对齐</li>
                  <li><strong>工具栏</strong> - 按钮组，左右对齐</li>
                  <li><strong>媒体对象</strong> - 图片 + 文字的组合</li>
                  <li><strong>居中布局</strong> - 水平垂直居中</li>
                  <li><strong>等高列</strong> - 多列自动等高</li>
                  <li><strong>动态内容</strong> - 内容多少决定元素大小</li>
                </ul>
              </div>

              <div className={styles.scenario}>
                <div className={styles.scenarioTitle}>❌ 不适合使用 Flexbox</div>
                <ul className={styles.scenarioItems}>
                  <li><strong>复杂网格</strong> - 需要精确控制行列的布局（用 Grid）</li>
                  <li><strong>异形布局</strong> - 元素跨行跨列（用 Grid）</li>
                  <li><strong>固定结构</strong> - 严格的行列结构（用 Grid）</li>
                  <li><strong>二维对齐</strong> - 同时控制行和列（用 Grid）</li>
                </ul>
              </div>

              <div className={styles.scenario}>
                <div className={styles.scenarioTitle}>🔄 Flexbox vs Grid</div>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th>特性</th>
                      <th>Flexbox</th>
                      <th>Grid</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>维度</td>
                      <td>一维（行或列）</td>
                      <td>二维（行和列）</td>
                    </tr>
                    <tr>
                      <td>布局驱动</td>
                      <td>内容驱动</td>
                      <td>结构驱动</td>
                    </tr>
                    <tr>
                      <td>换行</td>
                      <td>flex-wrap 自动换行</td>
                      <td>固定网格结构</td>
                    </tr>
                    <tr>
                      <td>对齐</td>
                      <td>强大的一维对齐</td>
                      <td>强大的二维对齐</td>
                    </tr>
                    <tr>
                      <td>跨行跨列</td>
                      <td>需要嵌套</td>
                      <td>原生支持</td>
                    </tr>
                    <tr>
                      <td>学习曲线</td>
                      <td>较简单</td>
                      <td>较复杂</td>
                    </tr>
                    <tr>
                      <td>最佳场景</td>
                      <td>导航、卡片、表单</td>
                      <td>页面布局、仪表板</td>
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
