import { NavLink } from 'react-router-dom'
import styles from './Layout.module.css'

const navItems = [
  { path: '/', label: '概览', icon: '◈', badge: null },
  { path: '/rem', label: 'rem 方案', icon: '⬡', badge: null },
  { path: '/vwvh', label: 'vw/vh 方案', icon: '◇', badge: null },
  { path: '/scale', label: 'scale 缩放', icon: '⬢', badge: null },
  { path: '/viewport-concepts', label: '视口概念', icon: '◐', badge: null },
  { path: '/media-query', label: '媒体查询', icon: '▣', badge: null },
  { path: '/grid', label: 'CSS Grid', icon: '⊞', badge: null },
  { path: '/flexbox', label: 'Flexbox', icon: '⇔', badge: null },
  { path: '/clamp', label: 'clamp()', icon: '⧈', badge: null },
  { path: '/container-query', label: 'Container Queries', icon: '⬚', badge: 'NEW' },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoContent}>
          <div className={styles.logoIcon}>⬡</div>
          <div>
            <div className={styles.logoText}>
              <span>Adaptive</span> Lab
            </div>
            <div className={styles.logoSubtext}>响应式方案实验室</div>
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        <div className={styles.navSection}>
          <div className={styles.navSectionTitle}>导航</div>
          {navItems.slice(0, 1).map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
              end={item.path === '/'}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navLabel}>{item.label}</span>
              {item.badge && <span className={styles.navBadge}>{item.badge}</span>}
            </NavLink>
          ))}
        </div>
        <div className={styles.navSection}>
          <div className={styles.navSectionTitle}>等比缩放方案</div>
          {navItems.slice(1, 5).map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
              style={{ animationDelay: `${(index + 1) * 50}ms` }}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navLabel}>{item.label}</span>
              {item.badge && <span className={styles.navBadge}>{item.badge}</span>}
            </NavLink>
          ))}
        </div>
        <div className={styles.navSection}>
          <div className={styles.navSectionTitle}>响应式布局方案</div>
          {navItems.slice(5).map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
              style={{ animationDelay: `${(index + 4) * 50}ms` }}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navLabel}>{item.label}</span>
              {item.badge && <span className={styles.navBadge}>{item.badge}</span>}
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  )
}
