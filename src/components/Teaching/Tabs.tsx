import { useState } from 'react'
import styles from './Teaching.module.css'

interface Tab {
  key: string
  label: string
}

interface TabsProps {
  items: Tab[]
  activeKey: string
  onChange: (key: string) => void
}

export function Tabs({ items, activeKey, onChange }: TabsProps) {
  return (
    <div className={styles.tabs}>
      {items.map((item) => (
        <button
          key={item.key}
          className={`${styles.tabItem} ${activeKey === item.key ? styles.active : ''}`}
          onClick={() => onChange(item.key)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
