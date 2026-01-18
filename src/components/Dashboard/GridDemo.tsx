import { useState } from 'react'
import styles from './GridDemo.module.css'

interface GridDemoProps {
  showTracks?: boolean
}

export function GridDemo({ showTracks = false }: GridDemoProps) {
  return (
    <div className={styles.gridDemo}>
      <div className={`${styles.gridContainer} ${showTracks ? styles.showTracks : ''}`}>
        {/* 网格轨道线可视化层 */}
        {showTracks && (
          <div className={styles.trackLines}>
            {/* 6 条垂直轨道线 (列线 1-6) */}
            <div className={styles.verticalTrack} style={{ gridColumn: '1' }} />
            <div className={styles.verticalTrack} style={{ gridColumn: '2' }} />
            <div className={styles.verticalTrack} style={{ gridColumn: '3' }} />
            <div className={styles.verticalTrack} style={{ gridColumn: '4' }} />
            <div className={styles.verticalTrack} style={{ gridColumn: '5' }} />
            <div className={styles.verticalTrack} style={{ gridColumn: '6' }} />

            {/* 6 条水平轨道线 (行线 1-6) */}
            <div className={styles.horizontalTrack} style={{ gridRow: '1' }} />
            <div className={styles.horizontalTrack} style={{ gridRow: '2' }} />
            <div className={styles.horizontalTrack} style={{ gridRow: '3' }} />
            <div className={styles.horizontalTrack} style={{ gridRow: '4' }} />
            <div className={styles.horizontalTrack} style={{ gridRow: '5' }} />
            <div className={styles.horizontalTrack} style={{ gridRow: '6' }} />
          </div>
        )}

        {/* Panel 1: 大标题区域 - 展示 grid-column 和 grid-row 跨行跨列 */}
        <div className={`${styles.panel} ${styles.panel1}`}>
          <span className={styles.gridLabel}>grid-column: 1/4, grid-row: 1/3</span>
          <div className={styles.panelTitle}>Grid 布局系统</div>
          <div className={styles.panelContent}>
            <p>CSS Grid 是一个二维布局系统，可以同时处理行和列。本 demo 展示了 Grid 的强大能力：</p>
            <div className={styles.tagList}>
              <span className={styles.tag}>grid-template-columns</span>
              <span className={styles.tag}>grid-template-rows</span>
              <span className={styles.tag}>grid-column</span>
              <span className={styles.tag}>grid-row</span>
              <span className={styles.tag}>gap</span>
              <span className={styles.tag}>repeat()</span>
              <span className={styles.tag}>fr 单位</span>
              <span className={styles.tag}>minmax()</span>
            </div>
          </div>
        </div>

        {/* Panel 2: 侧边栏 - 展示跨多行 */}
        <div className={`${styles.panel} ${styles.panel2}`}>
          <span className={styles.gridLabel}>grid-column: 4/6, grid-row: 1/4</span>
          <div className={styles.panelTitle}>快速统计</div>
          <div className={styles.panelContent}>
            <div className={styles.icon}>📊</div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>总用户数</div>
              <div className={styles.statValue}>128,456</div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '85%' }} />
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>活跃率</div>
              <div className={styles.statValue}>92.5%</div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: '92.5%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: 小卡片 - 展示跨 2 列 */}
        <div className={`${styles.panel} ${styles.panel3}`}>
          <span className={styles.gridLabel}>grid-column: 1/3, grid-row: 3</span>
          <div className={styles.panelTitle}>Grid 核心概念</div>
          <div className={styles.panelContent}>
            <ul className={styles.list}>
              <li className={styles.listItem}>网格容器（Grid Container）</li>
              <li className={styles.listItem}>网格项（Grid Item）</li>
              <li className={styles.listItem}>网格线（Grid Line）</li>
              <li className={styles.listItem}>网格轨道（Grid Track）</li>
            </ul>
          </div>
        </div>

        {/* Panel 4: 中等卡片 - 展示跨 2 行 */}
        <div className={`${styles.panel} ${styles.panel4}`}>
          <span className={styles.gridLabel}>grid-column: 3, grid-row: 3/5</span>
          <div className={styles.panelTitle}>月度趋势</div>
          <div className={styles.panelContent}>
            <div className={styles.icon}>📈</div>
            <div className={styles.miniChart}>
              <div className={styles.miniBar} style={{ height: '40%' }} />
              <div className={styles.miniBar} style={{ height: '60%' }} />
              <div className={styles.miniBar} style={{ height: '45%' }} />
              <div className={styles.miniBar} style={{ height: '80%' }} />
              <div className={styles.miniBar} style={{ height: '70%' }} />
              <div className={styles.miniBar} style={{ height: '95%' }} />
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
              过去 6 个月增长趋势
            </div>
          </div>
        </div>

        {/* Panel 5: 小方块 */}
        <div className={`${styles.panel} ${styles.panel5}`}>
          <span className={styles.gridLabel}>grid-column: 1, grid-row: 4</span>
          <div className={styles.panelTitle}>订单</div>
          <div className={styles.panelContent}>
            <div className={styles.icon}>📦</div>
            <div className={styles.statValue}>45,678</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>+12.5% vs 上月</div>
          </div>
        </div>

        {/* Panel 6: 小方块 */}
        <div className={`${styles.panel} ${styles.panel6}`}>
          <span className={styles.gridLabel}>grid-column: 2, grid-row: 4</span>
          <div className={styles.panelTitle}>收入</div>
          <div className={styles.panelContent}>
            <div className={styles.icon}>💰</div>
            <div className={styles.statValue}>¥1.2M</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>+23.8% vs 上月</div>
          </div>
        </div>

        {/* Panel 7: 底部横条 - 展示跨 3 列 */}
        <div className={`${styles.panel} ${styles.panel7}`}>
          <span className={styles.gridLabel}>grid-column: 1/4, grid-row: 5</span>
          <div className={styles.panelTitle}>Grid 单位系统</div>
          <div className={styles.panelContent}>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 150 }}>
                <strong style={{ color: 'var(--accent-cyan)' }}>fr (fraction)</strong>
                <div style={{ fontSize: 12, marginTop: 4 }}>弹性单位，按比例分配剩余空间</div>
              </div>
              <div style={{ flex: 1, minWidth: 150 }}>
                <strong style={{ color: 'var(--accent-cyan)' }}>repeat()</strong>
                <div style={{ fontSize: 12, marginTop: 4 }}>重复模式，简化重复定义</div>
              </div>
              <div style={{ flex: 1, minWidth: 150 }}>
                <strong style={{ color: 'var(--accent-cyan)' }}>minmax()</strong>
                <div style={{ fontSize: 12, marginTop: 4 }}>设置最小和最大尺寸范围</div>
              </div>
            </div>
          </div>
        </div>

        {/* Panel 8: 右下角大块 - 展示跨 2 列 2 行 */}
        <div className={`${styles.panel} ${styles.panel8}`}>
          <span className={styles.gridLabel}>grid-column: 4/6, grid-row: 4/6</span>
          <div className={styles.panelTitle}>Grid 优势</div>
          <div className={styles.panelContent}>
            <div className={styles.icon}>⚡</div>
            <ul className={styles.list}>
              <li className={styles.listItem}>二维布局：同时控制行和列</li>
              <li className={styles.listItem}>灵活定位：任意跨行跨列</li>
              <li className={styles.listItem}>对齐能力：强大的对齐选项</li>
              <li className={styles.listItem}>响应式：配合媒体查询完美适配</li>
              <li className={styles.listItem}>简洁代码：减少嵌套和 hack</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
