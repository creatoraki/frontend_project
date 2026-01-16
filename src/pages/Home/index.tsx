import { useNavigate } from 'react-router-dom'
import styles from './Home.module.css'

const solutions = [
  {
    path: '/rem',
    icon: '⬡',
    title: 'rem 方案',
    desc: '基于根字体大小的相对单位，通过动态计算 html 的 font-size 实现等比缩放',
    tags: ['等比缩放', '需要JS', '大屏看板'],
    category: 'scale',
  },
  {
    path: '/vwvh',
    icon: '◇',
    title: 'vw/vh 方案',
    desc: '使用视口百分比单位，1vw = 视口宽度的1%，纯 CSS 实现响应式',
    tags: ['纯CSS', '视口单位', '全屏展示'],
    category: 'scale',
  },
  {
    path: '/scale',
    icon: '⬢',
    title: 'scale 缩放方案',
    desc: '使用 CSS transform scale 对整个容器进行等比缩放，保持设计稿原始尺寸',
    tags: ['1:1还原', '整体缩放', '数据大屏'],
    category: 'scale',
  },
  {
    path: '/media-query',
    icon: '▣',
    title: '媒体查询方案',
    desc: '使用 @media 规则根据视口宽度应用不同样式，传统响应式设计核心技术',
    tags: ['断点切换', '响应式', '多端适配'],
    category: 'responsive',
  },
  {
    path: '/grid',
    icon: '⊞',
    title: 'CSS Grid 方案',
    desc: '二维网格布局系统，使用 auto-fit/auto-fill 配合 minmax() 实现自适应',
    tags: ['二维布局', '网格系统', '复杂看板'],
    category: 'responsive',
  },
  {
    path: '/flexbox',
    icon: '⇔',
    title: 'Flexbox 方案',
    desc: '一维弹性布局，通过 flex-grow/shrink/basis 控制元素伸缩',
    tags: ['弹性布局', '简单易用', '单行列'],
    category: 'responsive',
  },
  {
    path: '/clamp',
    icon: '⧈',
    title: 'clamp() 方案',
    desc: 'CSS 数学函数 clamp(min, preferred, max)，实现流式布局无断点过渡',
    tags: ['流式布局', '平滑过渡', '现代CSS'],
    category: 'responsive',
  },
  {
    path: '/container-query',
    icon: '⬚',
    title: 'Container Queries',
    desc: '容器查询允许元素根据父容器尺寸应用样式，实现组件级响应式',
    tags: ['容器查询', '组件级', '新特性'],
    badge: 'NEW',
    category: 'responsive',
  },
]

const comparisonData = [
  { name: 'rem', icon: '⬡', needsJS: true, ratio: true, responsive: false, complexity: '低', browser: '全部' },
  { name: 'vw/vh', icon: '◇', needsJS: false, ratio: true, responsive: false, complexity: '低', browser: '全部' },
  { name: 'scale', icon: '⬢', needsJS: true, ratio: true, responsive: false, complexity: '低', browser: '全部' },
  { name: '媒体查询', icon: '▣', needsJS: false, ratio: false, responsive: true, complexity: '中', browser: '全部' },
  { name: 'CSS Grid', icon: '⊞', needsJS: false, ratio: false, responsive: true, complexity: '中', browser: 'IE11+' },
  { name: 'Flexbox', icon: '⇔', needsJS: false, ratio: false, responsive: true, complexity: '低', browser: 'IE10+' },
  { name: 'clamp()', icon: '⧈', needsJS: false, ratio: true, responsive: true, complexity: '低', browser: '现代' },
  { name: 'Container Queries', icon: '⬚', needsJS: false, ratio: false, responsive: true, complexity: '中', browser: '最新' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          前端<span>自适应</span>方案全解析
        </h1>
        <p className={styles.heroSubtitle}>
          深入理解 8 种主流自适应方案的原理、实现方式和适用场景，
          通过实际的数据看板 Demo 直观感受不同方案的效果差异
        </p>
        <div className={styles.heroStats}>
          <div className={styles.heroStat}>
            <div className={styles.heroStatValue}>8</div>
            <div className={styles.heroStatLabel}>方案</div>
          </div>
          <div className={styles.heroStat}>
            <div className={styles.heroStatValue}>3</div>
            <div className={styles.heroStatLabel}>等比缩放</div>
          </div>
          <div className={styles.heroStat}>
            <div className={styles.heroStatValue}>5</div>
            <div className={styles.heroStatLabel}>响应式</div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className={styles.features}>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>◈</div>
          <div className={styles.featureTitle}>实时演示</div>
          <div className={styles.featureDesc}>每个方案都有可交互的数据看板 Demo</div>
        </div>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>⚡</div>
          <div className={styles.featureTitle}>原理讲解</div>
          <div className={styles.featureDesc}>深入浅出的技术原理和代码示例</div>
        </div>
        <div className={styles.feature}>
          <div className={styles.featureIcon}>⚖</div>
          <div className={styles.featureTitle}>优劣对比</div>
          <div className={styles.featureDesc}>全面分析各方案的适用场景</div>
        </div>
      </div>

      {/* Solution Cards */}
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>方案导航</h2>
        <span className={styles.sectionBadge}>8 种方案</span>
      </div>
      <div className={styles.cards}>
        {solutions.map((item) => (
          <div
            key={item.path}
            className={styles.card}
            onClick={() => navigate(item.path)}
          >
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>{item.icon}</div>
              {'badge' in item && item.badge && (
                <span className={styles.cardBadge}>{item.badge}</span>
              )}
            </div>
            <div className={styles.cardTitle}>{item.title}</div>
            <div className={styles.cardDesc}>{item.desc}</div>
            <div className={styles.cardTags}>
              {item.tags.map((tag, index) => (
                <span
                  key={tag}
                  className={`${styles.tag} ${index === 0 ? styles.pro : ''}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className={styles.cardArrow}>→</div>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <div className={styles.comparisonSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>方案对比</h2>
        </div>
        <div className={styles.comparisonTable}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>方案</th>
                  <th>需要 JS</th>
                  <th>等比缩放</th>
                  <th>响应式布局</th>
                  <th>实现复杂度</th>
                  <th>浏览器支持</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row) => (
                  <tr key={row.name}>
                    <td>
                      <div className={styles.solutionName}>
                        <span className={styles.solutionIcon}>{row.icon}</span>
                        {row.name}
                      </div>
                    </td>
                    <td>
                      <span className={row.needsJS ? styles.crossIcon : styles.checkIcon}>
                        {row.needsJS ? '✗' : '✓'}
                      </span>
                    </td>
                    <td>
                      <span className={row.ratio ? styles.checkIcon : styles.crossIcon}>
                        {row.ratio ? '✓' : '✗'}
                      </span>
                    </td>
                    <td>
                      <span className={row.responsive ? styles.checkIcon : styles.crossIcon}>
                        {row.responsive ? '✓' : '✗'}
                      </span>
                    </td>
                    <td>{row.complexity}</td>
                    <td>{row.browser}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Quick Start */}
      <div className={styles.quickStart}>
        <h3 className={styles.quickStartTitle}>开始探索</h3>
        <p className={styles.quickStartDesc}>
          选择一个方案开始学习，或者调整浏览器窗口大小来体验自适应效果
        </p>
        <div className={styles.quickStartButtons}>
          <button className={styles.primaryBtn} onClick={() => navigate('/rem')}>
            从 rem 方案开始
          </button>
          <button className={styles.secondaryBtn} onClick={() => navigate('/scale')}>
            查看 scale 方案
          </button>
        </div>
      </div>
    </div>
  )
}
