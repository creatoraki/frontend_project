import { useLocation } from 'react-router-dom'
import { useViewport } from '../../hooks/useViewport'
import styles from './Layout.module.css'

const pageTitles: Record<string, string> = {
  '/': '自适应方案概览',
  '/rem': 'rem 方案',
  '/vwvh': 'vw/vh 方案',
  '/scale': 'scale 缩放方案',
  '/media-query': '媒体查询方案',
  '/grid': 'CSS Grid 方案',
  '/flexbox': 'Flexbox 方案',
  '/clamp': 'clamp() 方案',
  '/container-query': 'Container Queries',
}

const pageSubtitles: Record<string, string> = {
  '/': '8种主流方案对比分析',
  '/rem': '基于根字体大小的等比缩放',
  '/vwvh': '视口百分比单位',
  '/scale': 'CSS transform 变换',
  '/media-query': '响应式断点切换',
  '/grid': '二维网格布局系统',
  '/flexbox': '一维弹性盒子布局',
  '/clamp': 'CSS 数学函数',
  '/container-query': '容器级响应式查询',
}

export default function Header() {
  const location = useLocation()
  const { width, height, deviceType } = useViewport()
  const title = pageTitles[location.pathname] || '自适应方案'
  const subtitle = pageSubtitles[location.pathname] || ''

  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <div>
          <h1 className={styles.headerTitle}>{title}</h1>
          {subtitle && (
            <div className={styles.headerBreadcrumb}>
              <span>{subtitle}</span>
            </div>
          )}
        </div>
      </div>
      <div className={styles.viewport}>
        <div className={styles.viewportItem}>
          <span className={styles.viewportIcon}>⬚</span>
          <div>
            <div className={styles.viewportLabel}>视口尺寸</div>
            <div className={styles.viewportValue}>{width} × {height}</div>
          </div>
        </div>
        <div className={styles.viewportDivider} />
        <div className={styles.deviceBadge}>
          <span className={styles.deviceDot} />
          {deviceType}
        </div>
        <div className={styles.viewportItem}>
          <span className={styles.viewportIcon}>◎</span>
          <div>
            <div className={styles.viewportLabel}>DPR</div>
            <div className={styles.viewportValue}>{window.devicePixelRatio}x</div>
          </div>
        </div>
      </div>
    </header>
  )
}
