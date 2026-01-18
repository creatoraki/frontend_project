import { useState, useEffect } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard } from '../../components/Teaching'
import { MediaQueryDemo } from '../../components/Dashboard'
import styles from './MediaQuerySolution.module.css'

const cssCode = `/* 传统布局方式 + 媒体查询 */

/* 统计卡片 - 使用 float 布局 */
.statCard {
  /* 默认：桌面端 - 4列布局 */
  float: left;
  width: 25%;
  padding: 0 10px;
  box-sizing: border-box;
}

/* 主内容区 - 使用 float 布局 */
.mainContent {
  /* 默认：桌面端 - 70% 宽度 */
  float: left;
  width: 70%;
  padding-right: 20px;
  box-sizing: border-box;
}

.sidebar {
  /* 默认：桌面端 - 30% 宽度 */
  float: right;
  width: 30%;
  box-sizing: border-box;
}

/* 图片网格 - 使用 inline-block 布局 */
.galleryItem {
  /* 默认：桌面端 - 3列布局 */
  display: inline-block;
  width: 33.333%;
  padding: 10px;
  box-sizing: border-box;
  vertical-align: top;
}

/* 清除浮动 */
.container::after {
  content: '';
  display: table;
  clear: both;
}

/* ============================================ */
/* 媒体查询 - 响应式断点 */
/* ============================================ */

/* 平板 (768px - 992px) */
@media (max-width: 992px) {
  /* 统计卡片改为 2列 */
  .statCard {
    width: 50%;
  }

  /* 主内容和侧边栏改为上下布局 */
  .mainContent {
    float: none;
    width: 100%;
    padding-right: 0;
    margin-bottom: 20px;
  }

  .sidebar {
    float: none;
    width: 100%;
  }

  /* 图片网格改为 2列 */
  .galleryItem {
    width: 50%;
  }
}

/* 手机横屏 (576px - 768px) */
@media (max-width: 768px) {
  /* 统计卡片保持 2列 */
  .statCard {
    width: 50%;
    padding: 0 8px;
  }

  /* 图片网格保持 2列 */
  .galleryItem {
    width: 50%;
    padding: 8px;
  }
}

/* 手机竖屏 (< 576px) */
@media (max-width: 576px) {
  /* 统计卡片改为 1列 */
  .statCard {
    width: 100%;
    float: none;
    padding: 0;
  }

  /* 图片网格改为 1列 */
  .galleryItem {
    width: 100%;
    display: block;
    padding: 8px 0;
  }
}`

const desktopFirstCode = `/* 桌面优先策略 - 从大屏开始 */

/* 统计卡片 - 默认桌面端 4列 */
.statCard {
  float: left;
  width: 25%;
  padding: 0 10px;
  box-sizing: border-box;
}

/* 小桌面 */
@media (max-width: 1199px) {
  .statCard {
    padding: 0 8px;
  }
}

/* 平板 */
@media (max-width: 991px) {
  .statCard {
    width: 50%;
  }
}

/* 手机 */
@media (max-width: 575px) {
  .statCard {
    width: 100%;
    float: none;
    padding: 0;
  }
}`

const breakpoints = [
  { name: 'xs', range: '< 576px', device: '手机竖屏' },
  { name: 'sm', range: '≥ 576px', device: '手机横屏' },
  { name: 'md', range: '≥ 768px', device: '平板' },
  { name: 'lg', range: '≥ 992px', device: '小桌面' },
  { name: 'xl', range: '≥ 1200px', device: '桌面' },
  { name: 'xxl', range: '≥ 1400px', device: '大屏' },
]

const prosConsData = {
  pros: [
    '真正的响应式：不同屏幕可以展示完全不同的布局，而不仅仅是缩放',
    '纯 CSS 实现：无需 JavaScript，性能好，SEO 友好',
    '成熟稳定：浏览器支持完善（IE9+），生态丰富（Bootstrap、Tailwind等）',
    '灵活性高：可以针对不同设备优化用户体验（移动端单列、PC端多列）',
    '可组合使用：可以与 rem、vw/vh、Flexbox、Grid 等方案结合',
  ],
  cons: [
    '维护成本高：需要为每个断点编写和维护样式代码，代码量大',
    '断点选择困难：设备尺寸多样化，很难覆盖所有情况，需要经验',
    '非等比缩放：不适合需要保持固定比例的场景（如数据大屏）',
    '测试工作量大：需要在多个断点下测试布局，确保各个尺寸下都正常',
    '设计成本高：需要设计师提供多套设计稿（移动端、平板、PC端）',
  ],
  bestFor: '响应式网站、多端适配、内容型网站（博客/新闻/电商）、需要不同屏幕不同布局的应用',
  notFor: '需要等比缩放的数据大屏、固定比例展示、1:1 还原设计稿的场景',
}

export default function MediaQuerySolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [viewportWidth, setViewportWidth] = useState(0)
  const [currentBreakpoint, setCurrentBreakpoint] = useState('')

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth
      setViewportWidth(width)

      // 判断当前断点
      if (width < 576) {
        setCurrentBreakpoint('xs')
      } else if (width < 768) {
        setCurrentBreakpoint('sm')
      } else if (width < 992) {
        setCurrentBreakpoint('md')
      } else if (width < 1200) {
        setCurrentBreakpoint('lg')
      } else if (width < 1400) {
        setCurrentBreakpoint('xl')
      } else {
        setCurrentBreakpoint('xxl')
      }
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>媒体查询方案</h1>
        <p className={styles.subtitle}>使用 @media 规则根据视口宽度应用不同样式，传统响应式设计的核心技术</p>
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
            <span className={styles.demoTitle}>传统布局 + 媒体查询响应式 Demo</span>
            <div className={styles.viewportInfo}>
              <div className={styles.infoChip}>
                视口宽度:<strong>{viewportWidth}px</strong>
              </div>
              <div className={styles.breakpointBadge}>
                {currentBreakpoint}
              </div>
            </div>
          </div>
          <div className={styles.mqWrapper}>
            <MediaQueryDemo />
          </div>
          <div className={styles.demoTip}>
            提示：本demo使用传统布局方式（float、inline-block）+ 媒体查询实现响应式。
            调整浏览器窗口观察布局变化：桌面端（4列统计卡片、左右分栏、3列图片）→ 平板（2列、上下分栏）→ 手机（1列）
          </div>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心概念">
            <p>
              <strong>媒体查询</strong>（Media Queries）是 CSS3 引入的一项强大功能，允许根据设备特性（如视口宽度、高度、方向等）
              应用不同的 CSS 样式。通过定义断点（Breakpoints），在不同屏幕尺寸下展示不同的布局，实现真正的响应式设计。
            </p>
            <p style={{ marginTop: 12 }}>
              本demo使用<strong>传统布局方式</strong>（float、inline-block）结合媒体查询，展示响应式设计的核心思想。
              虽然现代开发中更常用 Flexbox 和 Grid，但理解传统布局方式有助于：
            </p>
            <ul style={{ marginLeft: 20, marginTop: 8, lineHeight: 1.8, fontSize: 14, color: 'var(--text-secondary)' }}>
              <li>维护老项目代码（很多项目仍在使用传统布局）</li>
              <li>理解浏览器兼容性（IE8/9 不支持 Flexbox）</li>
              <li>掌握 CSS 布局的演进历史</li>
              <li>更深刻理解媒体查询的价值（解决传统布局的响应式难题）</li>
            </ul>
          </PrincipleCard>

          <PrincipleCard title="传统布局方式">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>Float 浮动布局</div>
                  <div className={styles.stepDesc}>
                    <strong>原理：</strong>元素脱离文档流，向左或向右浮动，直到碰到父元素边界或其他浮动元素<br />
                    <strong>用途：</strong>实现多列布局（如本demo的统计卡片、主内容+侧边栏）<br />
                    <strong>注意：</strong>需要清除浮动（clearfix），否则父元素高度塌陷
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>Inline-block 布局</div>
                  <div className={styles.stepDesc}>
                    <strong>原理：</strong>元素既保持块级元素特性（可设置宽高），又像行内元素一样排列<br />
                    <strong>用途：</strong>实现等宽网格布局（如本demo的图片网格）<br />
                    <strong>注意：</strong>元素间会有空白间隙（HTML换行导致），需设置父元素 font-size: 0 消除
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>百分比宽度</div>
                  <div className={styles.stepDesc}>
                    <strong>原理：</strong>使用百分比设置元素宽度，相对于父元素宽度计算<br />
                    <strong>用途：</strong>实现流式布局，元素宽度随容器变化<br />
                    <strong>示例：</strong>width: 25%（4列）、width: 50%（2列）、width: 100%（1列）
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="常用断点">
            <div className={styles.breakpointList}>
              {breakpoints.map((bp) => (
                <div key={bp.name} className={styles.breakpointItem}>
                  <div className={styles.breakpointName}>{bp.name}</div>
                  <div className={styles.breakpointRange}>{bp.range}</div>
                  <div className={styles.breakpointDevice}>{bp.device}</div>
                </div>
              ))}
            </div>
          </PrincipleCard>

          <PrincipleCard title="两种策略">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>移动优先（Mobile First）</div>
                  <div className={styles.stepDesc}>
                    默认样式针对小屏，使用 min-width 逐步增强。推荐使用，代码更简洁，性能更好。
                    适合新项目，符合移动互联网趋势。
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>桌面优先（Desktop First）</div>
                  <div className={styles.stepDesc}>
                    默认样式针对大屏，使用 max-width 逐步降级。适合已有桌面端项目，需要适配移动端的场景。
                    本demo采用此策略，更直观展示媒体查询的作用。
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="桌面优先示例（本demo使用）">
            <CodeBlock code={cssCode} language="css" title="desktop-first.css" />
          </PrincipleCard>

          <PrincipleCard title="移动优先对比">
            <CodeBlock code={desktopFirstCode} language="css" title="mobile-first.css" />
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="最佳适用场景">
            <div className={styles.scenarioGrid}>
              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🌐</div>
                <h3 className={styles.scenarioTitle}>响应式网站</h3>
                <p className={styles.scenarioDesc}>
                  企业官网、产品展示站、营销落地页等需要在不同设备上都有良好体验的网站。
                  可以针对移动端、平板、PC端设计不同的布局和交互方式。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 多端适配</div>
                  <div className={styles.featureTag}>✓ SEO友好</div>
                  <div className={styles.featureTag}>✓ 用户体验好</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📰</div>
                <h3 className={styles.scenarioTitle}>内容型网站</h3>
                <p className={styles.scenarioDesc}>
                  博客、新闻门户、文档站、知识库等以内容为主的网站。
                  移动端单列阅读，PC端多列展示，充分利用屏幕空间。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 阅读体验优化</div>
                  <div className={styles.featureTag}>✓ 内容优先</div>
                  <div className={styles.featureTag}>✓ 灵活布局</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🛒</div>
                <h3 className={styles.scenarioTitle}>电商平台</h3>
                <p className={styles.scenarioDesc}>
                  电商网站、商城系统等需要在不同设备上提供购物体验的应用。
                  移动端优化触摸操作，PC端展示更多商品信息和推荐。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 移动优先</div>
                  <div className={styles.featureTag}>✓ 转化率优化</div>
                  <div className={styles.featureTag}>✓ 多端一致</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📱</div>
                <h3 className={styles.scenarioTitle}>移动端H5应用</h3>
                <p className={styles.scenarioDesc}>
                  移动端H5活动页、小程序、PWA等需要适配不同手机尺寸的应用。
                  结合rem、vw等方案，实现更精细的移动端适配。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 手机适配</div>
                  <div className={styles.featureTag}>✓ 横竖屏切换</div>
                  <div className={styles.featureTag}>✓ 组合方案</div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="断点选择指南">
            <p style={{ marginBottom: 16, fontSize: 14, color: 'var(--text-secondary)' }}>
              选择合适的断点是媒体查询方案的关键。以下是常见的断点选择策略：
            </p>

            <div className={styles.comparisonTable}>
              <table>
                <thead>
                  <tr>
                    <th>框架/标准</th>
                    <th>xs</th>
                    <th>sm</th>
                    <th>md</th>
                    <th>lg</th>
                    <th>xl</th>
                    <th>xxl</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Bootstrap 5</strong></td>
                    <td>&lt; 576px</td>
                    <td>≥ 576px</td>
                    <td>≥ 768px</td>
                    <td>≥ 992px</td>
                    <td>≥ 1200px</td>
                    <td>≥ 1400px</td>
                  </tr>
                  <tr>
                    <td><strong>Tailwind CSS</strong></td>
                    <td>-</td>
                    <td>≥ 640px</td>
                    <td>≥ 768px</td>
                    <td>≥ 1024px</td>
                    <td>≥ 1280px</td>
                    <td>≥ 1536px</td>
                  </tr>
                  <tr>
                    <td><strong>Ant Design</strong></td>
                    <td>&lt; 576px</td>
                    <td>≥ 576px</td>
                    <td>≥ 768px</td>
                    <td>≥ 992px</td>
                    <td>≥ 1200px</td>
                    <td>≥ 1600px</td>
                  </tr>
                  <tr>
                    <td><strong>Material Design</strong></td>
                    <td>&lt; 600px</td>
                    <td>≥ 600px</td>
                    <td>≥ 960px</td>
                    <td>≥ 1280px</td>
                    <td>≥ 1920px</td>
                    <td>-</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                💡 选择建议
              </h4>
              <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
                <li>
                  <strong>使用UI框架：</strong>直接采用框架的断点体系（如Bootstrap、Tailwind），
                  保持一致性，减少学习成本
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>自定义断点：</strong>根据实际设备数据和用户画像选择断点，
                  不要盲目追求覆盖所有尺寸
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>移动优先：</strong>推荐使用 min-width 策略，从小屏开始逐步增强，
                  代码更简洁，性能更好
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>避免过多断点：</strong>3-5个断点通常足够，过多断点会增加维护成本
                </li>
              </ul>
            </div>
          </PrincipleCard>

          <PrincipleCard title="与其他方案对比">
            <div className={styles.comparisonTable}>
              <table>
                <thead>
                  <tr>
                    <th>方案</th>
                    <th>响应式能力</th>
                    <th>开发效率</th>
                    <th>维护成本</th>
                    <th>适用场景</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>媒体查询</strong></td>
                    <td style={{ color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-red)' }}>⭐⭐</td>
                    <td>响应式网站、多端应用</td>
                  </tr>
                  <tr>
                    <td><strong>scale缩放</strong></td>
                    <td style={{ color: 'var(--accent-red)' }}>⭐</td>
                    <td style={{ color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td>数据大屏、固定比例</td>
                  </tr>
                  <tr>
                    <td><strong>rem方案</strong></td>
                    <td style={{ color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td>移动端H5、等比缩放</td>
                  </tr>
                  <tr>
                    <td><strong>vw/vh方案</strong></td>
                    <td style={{ color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-green)' }}>⭐⭐⭐⭐</td>
                    <td style={{ color: 'var(--accent-green)' }}>⭐⭐⭐⭐</td>
                    <td>全屏应用、简单布局</td>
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
                媒体查询通常不单独使用，而是与其他方案组合：<br />
                <strong>媒体查询 + Flexbox/Grid：</strong>最常见的组合，实现灵活的响应式布局<br />
                <strong>媒体查询 + rem：</strong>移动端H5常用，断点控制布局，rem控制尺寸<br />
                <strong>媒体查询 + vw/vh：</strong>全屏应用，断点控制布局，vw/vh控制尺寸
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
