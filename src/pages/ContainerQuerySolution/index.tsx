import { useState } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { DataTable } from '../../components/Dashboard'
import styles from './ContainerQuerySolution.module.css'

const basicCode = `/* Container Queries 基础用法 */

/* 1. 定义容器 */
.card-container {
  container-type: inline-size;  /* 基于宽度查询 */
  container-name: card;         /* 可选：命名容器 */
}

/* 简写形式 */
.card-container {
  container: card / inline-size;
}

/* 2. 编写容器查询 */
@container card (min-width: 300px) {
  .card-content {
    display: flex;
    gap: 16px;
  }
}

@container card (max-width: 299px) {
  .card-content {
    display: block;
  }
}`

const containerTypesCode = `/* container-type 取值 */

/* inline-size: 基于容器的行内尺寸（通常是宽度）查询 */
.container {
  container-type: inline-size;
}

/* size: 基于容器的宽度和高度查询 */
.container {
  container-type: size;
}

/* normal: 默认值，不建立查询容器 */
.container {
  container-type: normal;
}

/* 注意：使用 size 时容器必须有明确的高度 */`

const dashboardCode = `/* 数据看板中的 Container Queries 应用 */

/* 统计卡片容器 */
.stat-card {
  container-type: inline-size;
  container-name: stat;
}

/* 默认：紧凑布局 */
.stat-content {
  padding: 12px;
}
.stat-value {
  font-size: 20px;
}
.stat-trend {
  display: none;
}

/* 卡片宽度 >= 180px：显示趋势 */
@container stat (min-width: 180px) {
  .stat-content {
    padding: 16px;
  }
  .stat-value {
    font-size: 24px;
  }
  .stat-trend {
    display: block;
  }
}

/* 卡片宽度 >= 250px：完整布局 */
@container stat (min-width: 250px) {
  .stat-content {
    padding: 20px;
  }
  .stat-value {
    font-size: 32px;
  }
}

/* 图表面板容器 */
.chart-panel {
  container-type: inline-size;
  container-name: chart;
}

/* 面板窄时隐藏图例 */
@container chart (max-width: 400px) {
  .chart-legend {
    display: none;
  }
}`

const vsMediaQueryCode = `/* Media Query vs Container Query 对比 */

/* Media Query: 基于视口 */
@media (min-width: 768px) {
  .card {
    display: flex;
  }
}
/* 问题：同一组件在不同位置（侧边栏 vs 主内容区）
   可能需要不同布局，但视口宽度相同 */

/* Container Query: 基于容器 */
@container (min-width: 300px) {
  .card {
    display: flex;
  }
}
/* 优势：组件根据自身容器大小响应，
   真正实现组件级别的响应式 */`

const prosConsData = {
  pros: [
    '组件级响应式，真正可复用',
    '组件不依赖外部布局上下文',
    '同一组件在不同位置自动适配',
    '更符合组件化开发思维',
  ],
  cons: [
    '较新特性，旧浏览器不支持',
    '需要显式定义容器',
    '性能开销略高于媒体查询',
    '调试工具支持还在完善中',
  ],
  bestFor: '可复用组件库、组件级响应式、设计系统、微前端',
  notFor: '需要支持旧浏览器的项目、简单的页面级响应式',
}

export default function ContainerQuerySolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [containerWidth, setContainerWidth] = useState(100)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Container Queries 方案</h1>
        <p className={styles.subtitle}>基于容器尺寸而非视口尺寸的响应式设计，实现真正的组件级响应式</p>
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
            <span className={styles.demoTitle}>数据看板 Demo（Container Queries 实现）</span>
            <div className={styles.sliderContainer}>
              <span className={styles.sliderLabel}>容器宽度:</span>
              <input
                type="range"
                min="30"
                max="100"
                value={containerWidth}
                onChange={(e) => setContainerWidth(Number(e.target.value))}
                className={styles.slider}
              />
              <span className={styles.sliderValue}>{containerWidth}%</span>
            </div>
          </div>
          <div className={styles.cqDashboard} style={{ width: `${containerWidth}%` }}>
            <div className={styles.cqStats}>
              <div className={styles.cqStatCard}>
                <div className={styles.cqStatInner}>
                  <div className={styles.cqStatTitle}>总用户数</div>
                  <div className={styles.cqStatValue}>128,456</div>
                  <div className={styles.cqStatTrend}>↑ 12.5%</div>
                </div>
              </div>
              <div className={styles.cqStatCard}>
                <div className={styles.cqStatInner}>
                  <div className={styles.cqStatTitle}>活跃用户</div>
                  <div className={styles.cqStatValue}>45,678</div>
                  <div className={styles.cqStatTrend}>↑ 8.3%</div>
                </div>
              </div>
              <div className={styles.cqStatCard}>
                <div className={styles.cqStatInner}>
                  <div className={styles.cqStatTitle}>转化率</div>
                  <div className={styles.cqStatValue}>23.5%</div>
                  <div className={styles.cqStatTrend}>↑ 2.1%</div>
                </div>
              </div>
              <div className={styles.cqStatCard}>
                <div className={styles.cqStatInner}>
                  <div className={styles.cqStatTitle}>总收入</div>
                  <div className={styles.cqStatValue}>¥1.2M</div>
                  <div className={styles.cqStatTrend}>↑ 15.7%</div>
                </div>
              </div>
            </div>
            <div className={styles.cqCharts}>
              <div className={styles.cqChart}>
                <div className={styles.cqChartInner}>
                  <div className={styles.cqChartTitle}>趋势图</div>
                  <div className={styles.cqChartContent}>
                    <div className={styles.cqChartMain}>图表区域</div>
                    <div className={styles.cqChartLegend}>
                      <div className={styles.cqLegendItem}>
                        <span className={styles.cqLegendDot} style={{ background: '#4fc3f7' }} />
                        <span>访问量</span>
                      </div>
                      <div className={styles.cqLegendItem}>
                        <span className={styles.cqLegendDot} style={{ background: '#66bb6a' }} />
                        <span>转化量</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.cqChart}>
                <div className={styles.cqChartInner}>
                  <div className={styles.cqChartTitle}>分布图</div>
                  <div className={styles.cqChartContent}>
                    <div className={styles.cqChartMain}>图表区域</div>
                    <div className={styles.cqChartLegend}>
                      <div className={styles.cqLegendItem}>
                        <span className={styles.cqLegendDot} style={{ background: '#ff7043' }} />
                        <span>移动端</span>
                      </div>
                      <div className={styles.cqLegendItem}>
                        <span className={styles.cqLegendDot} style={{ background: '#ab47bc' }} />
                        <span>桌面端</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.cqTable}>
              <DataTable title="详细数据" />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13 }}>
            提示：拖动滑块调整容器宽度，观察卡片和图表根据容器大小自动调整布局（趋势指标显示/隐藏、图例显示/隐藏）
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>Container Queries</strong>（容器查询）允许根据父容器的尺寸而非视口尺寸来应用样式。
              这使得组件可以根据其所在容器的大小自适应，实现真正的组件级响应式设计。
            </p>
            <div className={styles.cqDemo}>
              <p style={{ marginBottom: 16, color: '#666', fontSize: 14 }}>
                拖动下方盒子的右边缘调整宽度，观察内容变化：
              </p>
              <div className={styles.cqVisual}>
                <div className={styles.cqBox} style={{ width: 150 }}>
                  <div className={styles.cqBoxInner}>
                    <div className={styles.cqBoxTitle}>小容器</div>
                    <div className={styles.cqBoxDesc}>150px</div>
                  </div>
                </div>
                <div className={styles.cqBox} style={{ width: 250 }}>
                  <div className={styles.cqBoxInner}>
                    <div className={styles.cqBoxTitle}>中容器</div>
                    <div className={styles.cqBoxDesc}>250px</div>
                  </div>
                </div>
                <div className={styles.cqBox} style={{ width: 350 }}>
                  <div className={styles.cqBoxInner}>
                    <div className={styles.cqBoxTitle}>大容器</div>
                    <div className={styles.cqBoxDesc}>350px</div>
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="使用步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>定义容器</div>
                  <div className={styles.stepDesc}>
                    使用 container-type 将元素声明为查询容器。inline-size 基于宽度查询，size 基于宽高查询
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>命名容器（可选）</div>
                  <div className={styles.stepDesc}>
                    使用 container-name 为容器命名，便于在嵌套容器中指定查询目标
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>编写容器查询</div>
                  <div className={styles.stepDesc}>
                    使用 @container 规则编写基于容器尺寸的样式，语法类似 @media
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="基础语法">
            <CodeBlock code={basicCode} language="css" title="Container Queries 基础" />
          </PrincipleCard>

          <PrincipleCard title="容器类型">
            <CodeBlock code={containerTypesCode} language="css" title="container-type" />
          </PrincipleCard>

          <PrincipleCard title="看板应用">
            <CodeBlock code={dashboardCode} language="css" title="实际应用" />
          </PrincipleCard>

          <PrincipleCard title="与媒体查询对比">
            <CodeBlock code={vsMediaQueryCode} language="css" title="对比" />
            <table className={styles.propertyTable}>
              <thead>
                <tr>
                  <th>特性</th>
                  <th>Media Query</th>
                  <th>Container Query</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>查询基准</td>
                  <td>视口尺寸</td>
                  <td>容器尺寸</td>
                </tr>
                <tr>
                  <td>组件复用</td>
                  <td>依赖外部上下文</td>
                  <td>真正独立</td>
                </tr>
                <tr>
                  <td>适用场景</td>
                  <td>页面级布局</td>
                  <td>组件级响应式</td>
                </tr>
                <tr>
                  <td>浏览器支持</td>
                  <td>完善</td>
                  <td>现代浏览器</td>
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
