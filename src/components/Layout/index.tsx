import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import FloatingToggle from '../FloatingToggle'
import { useLayout } from '../../contexts/LayoutContext'
import styles from './Layout.module.css'

export default function Layout() {
  const location = useLocation()
  const [isTransitioning, setIsTransitioning] = useState(false)
  const { isUIHidden } = useLayout()

  useEffect(() => {
    setIsTransitioning(true)
    const timer = setTimeout(() => setIsTransitioning(false), 50)
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <div className={styles.layout}>
      <div className={`${styles.sidebar} ${isUIHidden ? styles.sidebarHidden : ''}`}>
        <Sidebar />
      </div>
      <div className={styles.main}>
        <div className={`${styles.header} ${isUIHidden ? styles.headerHidden : ''}`}>
          <Header />
        </div>
        <div className={`${styles.content} ${isTransitioning ? '' : styles.pageEnter}`}>
          <Outlet />
        </div>
      </div>
      <FloatingToggle />
    </div>
  )
}
