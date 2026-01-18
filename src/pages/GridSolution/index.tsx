import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { GridDemo } from '../../components/Dashboard'
import styles from './GridSolution.module.css'

const gridBasicCode = `/* 5×5 网格容器 - 展示 Grid 的核心能力 */
.gridContainer {
  display: grid;

  /* 使用 repeat() 和 fr 单位创建 5 列等宽网格 */
  grid-template-columns: repeat(5, 1fr);

  /* 使用 minmax() 确保最小高度，同时允许内容撑开 */
  grid-template-rows: repeat(5, minmax(140px, auto));

  /* 使用 gap 设置网格间距 */
  gap: 16px;

  width: 100%;
  height: 100%;
}

/* fr 单位：fraction（分数），表示可用空间的一部分 */
/* repeat(5, 1fr) 等价于 1fr 1fr 1fr 1fr 1fr */
/* minmax(140px, auto)：最小 140px，最大由内容决定 */`

const gridSpanCode = `/* 跨行跨列 - Grid 的强大之处 */

/* Panel 1: 跨 3 列 2 行 - 大标题区域 */
.panel1 {
  grid-column: 1 / 4;  /* 从第 1 列线到第 4 列线（占据 3 列）*/
  grid-row: 1 / 3;     /* 从第 1 行线到第 3 行线（占据 2 行）*/
}

/* Panel 2: 跨 2 列 3 行 - 侧边栏 */
.panel2 {
  grid-column: 4 / 6;  /* 从第 4 列线到第 6 列线（占据 2 列）*/
  grid-row: 1 / 4;     /* 从第 1 行线到第 4 行线（占据 3 行）*/
}

/* Panel 3: 跨 2 列 1 行 - 小卡片 */
.panel3 {
  grid-column: 1 / 3;  /* 占据 2 列 */
  grid-row: 3;         /* 占据第 3 行 */
}

/* Panel 4: 跨 1 列 2 行 - 中等卡片 */
.panel4 {
  grid-column: 3;      /* 占据第 3 列 */
  grid-row: 3 / 5;     /* 占据 2 行 */
}

/* Panel 8: 跨 2 列 2 行 - 右下角大块 */
.panel8 {
  grid-column: 4 / 6;  /* 占据 2 列 */
  grid-row: 4 / 6;     /* 占据 2 行 */
}

/* 网格线编号规则：
   - 列线从左到右：1, 2, 3, 4, 5, 6
   - 行线从上到下：1, 2, 3, 4, 5, 6
   - grid-column: 1 / 4 表示从第 1 条列线到第 4 条列线
   - 也可以使用负数：-1 表示最后一条线
*/`

const gridUnitsCode = `/* Grid 单位系统 */

/* 1. fr 单位（fraction）- 弹性单位 */
.container1 {
  grid-template-columns: 1fr 2fr 1fr;
  /* 第 1 列占 1 份，第 2 列占 2 份，第 3 列占 1 份 */
  /* 总共 4 份，第 2 列占 50%，第 1、3 列各占 25% */
}

/* 2. repeat() 函数 - 简化重复定义 */
.container2 {
  grid-template-columns: repeat(5, 1fr);
  /* 等价于：1fr 1fr 1fr 1fr 1fr */
}

.container3 {
  grid-template-columns: repeat(3, 100px 200px);
  /* 等价于：100px 200px 100px 200px 100px 200px */
}

/* 3. minmax() 函数 - 设置尺寸范围 */
.container4 {
  grid-template-columns: minmax(200px, 1fr) minmax(300px, 2fr);
  /* 第 1 列：最小 200px，最大 1fr */
  /* 第 2 列：最小 300px，最大 2fr */
}

.container5 {
  grid-template-rows: repeat(5, minmax(140px, auto));
  /* 每行最小 140px，最大由内容决定 */
}

/* 4. auto-fit / auto-fill - 自动计算列数 */
.container6 {
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  /* 自动计算能放下多少列（每列最小 280px）*/
  /* auto-fit: 空列会折叠，剩余空间分配给现有列 */
}

.container7 {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  /* auto-fill: 空列保留，不会折叠 */
}`

const gridAlignCode = `/* Grid 对齐能力 */

/* 容器级别对齐 - 控制所有网格项 */
.container {
  /* 水平对齐（沿行轴）*/
  justify-items: start | end | center | stretch;

  /* 垂直对齐（沿列轴）*/
  align-items: start | end | center | stretch;

  /* 简写 */
  place-items: center center;  /* 垂直 水平 */

  /* 网格整体在容器中的对齐 */
  justify-content: start | end | center | space-between | space-around;
  align-content: start | end | center | space-between | space-around;
}

/* 网格项级别对齐 - 控制单个网格项 */
.item {
  /* 水平对齐 */
  justify-self: start | end | center | stretch;

  /* 垂直对齐 */
  align-self: start | end | center | stretch;

  /* 简写 */
  place-self: center center;
}`

const gridAreasCode = `/* grid-template-areas - 命名区域布局 */

.dashboard {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto auto 1fr auto;
  gap: 20px;

  /* 使用 ASCII 艺术定义布局 */
  grid-template-areas:
    "header header header header"
    "stat1  stat2  stat3  stat4"
    "chart1 chart1 chart2 chart2"
    "table  table  table  table";
}

/* 将元素分配到命名区域 */
.header { grid-area: header; }
.stat1  { grid-area: stat1; }
.stat2  { grid-area: stat2; }
.chart1 { grid-area: chart1; }
.table  { grid-area: table; }

/* 响应式调整 - 重新定义区域 */
@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "stat1"
      "stat2"
      "stat3"
      "stat4"
      "chart1"
      "chart2"
      "table";
  }
}

/* 优势：布局结构一目了然，易于维护和调整 */`

const prosConsData = {
  pros: [
    '二维布局能力：同时控制行和列，Flexbox 只能控制一维',
    '灵活定位：任意跨行跨列，轻松实现复杂布局（如本demo的异形panel）',
    '对齐能力强大：提供多种对齐选项（justify-items、align-items、place-items等）',
    '响应式友好：配合媒体查询，轻松实现不同屏幕下的布局变化',
    '代码简洁：减少嵌套和 hack，布局逻辑清晰',
    'grid-template-areas：使用命名区域，布局结构一目了然',
    'auto-fit/auto-fill：自动计算列数，实现自适应网格',
  ],
  cons: [
    '学习曲线：概念较多（网格线、网格轨道、fr单位、minmax等），需要时间掌握',
    '浏览器兼容性：IE11 支持有限（需要 -ms- 前缀，且功能不完整）',
    '调试难度：复杂布局调试相对困难，需要借助浏览器开发者工具',
    '过度使用：简单的单行/单列布局用 Flexbox 更简单，不要为了用 Grid 而用 Grid',
  ],
  bestFor: '复杂的二维布局（仪表盘、卡片网格、杂志式布局）、需要精确控制行列的场景、响应式网格系统',
  notFor: '简单的单行/单列布局（用 Flexbox）、需要兼容 IE10 及以下的项目、一维对齐场景',
}

export default function GridSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [showTracks, setShowTracks] = useState(false)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>CSS Grid 方案</h1>
        <p className={styles.subtitle}>二维网格布局系统，展示 Grid 的强大能力：5×5 异形网格、跨行跨列、fr 单位、minmax() 函数</p>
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
            <span className={styles.demoTitle}>5×5 异形网格布局 Demo（纯 CSS Grid 实现）</span>
            <div className={styles.trackToggle}>
              <label className={styles.toggleLabel}>
                <input
                  type="checkbox"
                  checked={showTracks}
                  onChange={(e) => setShowTracks(e.target.checked)}
                  className={styles.toggleInput}
                />
                <span className={styles.toggleSlider}></span>
                <span className={styles.toggleText}>显示网格轨道</span>
              </label>
            </div>
          </div>
          <div className={styles.gridWrapper}>
            <GridDemo showTracks={showTracks} />
          </div>
          <div className={styles.demoTip}>
            <strong>提示：</strong>本demo展示了一个 5×5 的网格布局，包含 8 个异形 panel（不同的跨行跨列组合）。
            开启"显示网格轨道"可以看到网格线，帮助理解 Grid 布局原理。
            每个 panel 右上角显示了其 grid-column 和 grid-row 属性值。
          </div>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>CSS Grid</strong> 是一个强大的二维布局系统，可以同时控制行和列。
              与 Flexbox 的一维布局不同，Grid 可以精确控制元素在行和列上的位置和大小，
              非常适合实现复杂的网格布局、仪表盘、杂志式布局等。
            </p>
            <p style={{ marginTop: 12 }}>
              本demo使用 5×5 网格（25个单元格），通过 8 个异形 panel 展示 Grid 的核心能力：
            </p>
            <ul style={{ marginLeft: 20, marginTop: 8, lineHeight: 1.8, fontSize: 14, color: 'var(--text-secondary)' }}>
              <li><strong>grid-template-columns/rows：</strong>定义网格的列和行</li>
              <li><strong>repeat() 函数：</strong>简化重复定义</li>
              <li><strong>fr 单位：</strong>弹性单位，按比例分配空间</li>
              <li><strong>minmax() 函数：</strong>设置尺寸范围</li>
              <li><strong>grid-column/row：</strong>控制元素跨行跨列</li>
              <li><strong>gap：</strong>设置网格间距</li>
            </ul>
          </PrincipleCard>

          <PrincipleCard title="基础网格定义">
            <CodeBlock code={gridBasicCode} language="css" title="grid-basic.css" />
          </PrincipleCard>

          <PrincipleCard title="跨行跨列布局">
            <p style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-secondary)' }}>
              Grid 的强大之处在于可以轻松实现跨行跨列布局。通过 grid-column 和 grid-row 属性，
              可以精确控制元素占据的网格区域。本demo的 8 个 panel 展示了各种跨行跨列组合。
            </p>
            <CodeBlock code={gridSpanCode} language="css" title="grid-span.css" />
          </PrincipleCard>

          <PrincipleCard title="Grid 单位系统">
            <p style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-secondary)' }}>
              Grid 提供了丰富的单位系统，包括 fr 单位、repeat() 函数、minmax() 函数、auto-fit/auto-fill 等，
              可以灵活地定义网格的尺寸和行为。
            </p>
            <CodeBlock code={gridUnitsCode} language="css" title="grid-units.css" />
          </PrincipleCard>

          <PrincipleCard title="Grid 对齐能力">
            <p style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-secondary)' }}>
              Grid 提供了强大的对齐能力，可以在容器级别和网格项级别分别控制对齐方式。
            </p>
            <CodeBlock code={gridAlignCode} language="css" title="grid-align.css" />
          </PrincipleCard>

          <PrincipleCard title="命名区域布局">
            <p style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-secondary)' }}>
              grid-template-areas 是 Grid 的一个强大特性，可以使用 ASCII 艺术的方式直观地定义布局结构，
              代码可读性极高，易于维护。
            </p>
            <CodeBlock code={gridAreasCode} language="css" title="grid-areas.css" />
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="最佳适用场景">
            <div className={styles.scenarioGrid}>
              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📊</div>
                <h3 className={styles.scenarioTitle}>仪表盘 / Dashboard</h3>
                <p className={styles.scenarioDesc}>
                  数据可视化仪表盘、管理后台等需要复杂网格布局的场景。
                  可以轻松实现不同大小的卡片组合，统计卡片、图表、表格等元素灵活排列。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 异形布局</div>
                  <div className={styles.featureTag}>✓ 精确控制</div>
                  <div className={styles.featureTag}>✓ 响应式</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🖼️</div>
                <h3 className={styles.scenarioTitle}>图片画廊 / 瀑布流</h3>
                <p className={styles.scenarioDesc}>
                  图片展示、作品集、商品列表等需要网格排列的场景。
                  使用 auto-fit/auto-fill 可以实现自适应列数，图片自动填充容器。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 自适应列数</div>
                  <div className={styles.featureTag}>✓ 等宽布局</div>
                  <div className={styles.featureTag}>✓ 间距统一</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📰</div>
                <h3 className={styles.scenarioTitle}>杂志式布局</h3>
                <p className={styles.scenarioDesc}>
                  新闻门户、博客、内容平台等需要复杂排版的场景。
                  可以实现类似报纸杂志的多栏布局，文章、图片、广告位灵活组合。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 多栏布局</div>
                  <div className={styles.featureTag}>✓ 灵活组合</div>
                  <div className={styles.featureTag}>✓ 视觉丰富</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🎨</div>
                <h3 className={styles.scenarioTitle}>页面整体布局</h3>
                <p className={styles.scenarioDesc}>
                  使用 grid-template-areas 定义页面的整体结构（header、sidebar、main、footer）。
                  代码直观易懂，响应式调整简单，只需重新定义 areas 即可。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 结构清晰</div>
                  <div className={styles.featureTag}>✓ 易于维护</div>
                  <div className={styles.featureTag}>✓ 响应式简单</div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="Grid vs Flexbox 选择指南">
            <div className={styles.comparisonTable}>
              <table>
                <thead>
                  <tr>
                    <th>场景</th>
                    <th>推荐方案</th>
                    <th>原因</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>单行/单列布局</td>
                    <td><strong style={{ color: 'var(--accent-purple)' }}>Flexbox</strong></td>
                    <td>Flexbox 更简单，代码更少</td>
                  </tr>
                  <tr>
                    <td>导航栏、工具栏</td>
                    <td><strong style={{ color: 'var(--accent-purple)' }}>Flexbox</strong></td>
                    <td>一维布局，Flexbox 的强项</td>
                  </tr>
                  <tr>
                    <td>卡片网格、图片画廊</td>
                    <td><strong style={{ color: 'var(--accent-cyan)' }}>Grid</strong></td>
                    <td>二维布局，Grid 更合适</td>
                  </tr>
                  <tr>
                    <td>仪表盘、复杂布局</td>
                    <td><strong style={{ color: 'var(--accent-cyan)' }}>Grid</strong></td>
                    <td>需要精确控制行列，Grid 是最佳选择</td>
                  </tr>
                  <tr>
                    <td>页面整体布局</td>
                    <td><strong style={{ color: 'var(--accent-cyan)' }}>Grid</strong></td>
                    <td>grid-template-areas 直观易懂</td>
                  </tr>
                  <tr>
                    <td>内容大小不确定</td>
                    <td><strong style={{ color: 'var(--accent-purple)' }}>Flexbox</strong></td>
                    <td>Flexbox 更灵活，自动适应内容</td>
                  </tr>
                  <tr>
                    <td>需要固定网格</td>
                    <td><strong style={{ color: 'var(--accent-cyan)' }}>Grid</strong></td>
                    <td>Grid 可以精确定义网格尺寸</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{
              marginTop: 20,
              padding: '16px 20px',
              background: 'rgba(79, 195, 247, 0.1)',
              border: '1px solid rgba(79, 195, 247, 0.3)',
              borderRadius: '10px'
            }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: 8 }}>
                💡 组合使用建议
              </h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>
                Grid 和 Flexbox 不是互斥的，而是互补的。最佳实践是：<br />
                <strong>Grid 用于整体布局：</strong>定义页面的大框架（header、main、sidebar、footer）<br />
                <strong>Flexbox 用于组件内部：</strong>实现组件内部的一维布局（按钮组、导航栏、卡片内容等）<br />
                <strong>示例：</strong>用 Grid 定义仪表盘的网格结构，用 Flexbox 实现每个卡片内部的布局
              </p>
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
