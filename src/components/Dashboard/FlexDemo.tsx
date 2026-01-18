import styles from './FlexDemo.module.css'

interface FlexDemoProps {
  showBoundaries?: boolean
}

export function FlexDemo({ showBoundaries = false }: FlexDemoProps) {
  return (
    <div className={styles.flexDemo}>
      <div className={`${styles.flexContainer} ${showBoundaries ? styles.showBoundaries : ''}`}>
        {/* Item 1: 大标题区域 - flex-grow: 3 */}
        <div className={`${styles.flexItem} ${styles.item1}`}>
          <span className={styles.flexLabel}>flex: 3 1 40%</span>
          <div className={styles.itemTitle}>Flexbox 布局系统</div>
          <div className={styles.itemContent}>
            <p>Flexbox 是一维布局系统，擅长处理动态内容。核心特性：</p>
            <div className={styles.tagList}>
              <span className={styles.tag}>flex-grow</span>
              <span className={styles.tag}>flex-shrink</span>
              <span className={styles.tag}>flex-basis</span>
              <span className={styles.tag}>flex-wrap</span>
              <span className={styles.tag}>align-items</span>
              <span className={styles.tag}>justify-content</span>
            </div>
          </div>
        </div>

        {/* Item 2: 中等卡片 - flex-grow: 2 */}
        <div className={`${styles.flexItem} ${styles.item2}`}>
          <span className={styles.flexLabel}>flex: 2 1 25%</span>
          <div className={styles.itemTitle}>动态伸缩</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>📊</div>
            <p>flex-grow: 2 表示这个元素会占据 2 份剩余空间。内容越多，占据空间越大。</p>
            <div className={styles.statValue}>2x</div>
          </div>
        </div>

        {/* Item 3: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item3}`}>
          <span className={styles.flexLabel}>flex: 1 1 15%</span>
          <div className={styles.itemTitle}>标准伸缩</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>📦</div>
            <div className={styles.statValue}>1x</div>
          </div>
        </div>

        {/* Item 4: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item4}`}>
          <span className={styles.flexLabel}>flex: 1 1 15%</span>
          <div className={styles.itemTitle}>等比例</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>💰</div>
            <div className={styles.statValue}>1x</div>
          </div>
        </div>

        {/* Item 5: 侧边栏 - flex-grow: 1, 固定宽度 */}
        <div className={`${styles.flexItem} ${styles.item5}`}>
          <span className={styles.flexLabel}>flex: 0 0 180px</span>
          <div className={styles.itemTitle}>固定宽度</div>
          <div className={styles.itemContent}>
            <p style={{ fontSize: 12 }}>flex: 0 0 180px 表示不伸缩，固定 180px 宽度</p>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: '75%' }} />
            </div>
          </div>
        </div>

        {/* Item 6: 中等卡片 - flex-grow: 2 */}
        <div className={`${styles.flexItem} ${styles.item6}`}>
          <span className={styles.flexLabel}>flex: 2 1 30%</span>
          <div className={styles.itemTitle}>内容驱动布局</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>📈</div>
            <p>Flexbox 的核心优势：内容多少决定元素大小。这段文字越多，这个卡片就会占据更多空间。</p>
            <div className={styles.miniChart}>
              <div className={styles.miniBar} style={{ height: '40%' }} />
              <div className={styles.miniBar} style={{ height: '60%' }} />
              <div className={styles.miniBar} style={{ height: '80%' }} />
              <div className={styles.miniBar} style={{ height: '95%' }} />
            </div>
          </div>
        </div>

        {/* Item 7: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item7}`}>
          <span className={styles.flexLabel}>flex: 1 1 20%</span>
          <div className={styles.itemTitle}>自适应</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>⚡</div>
            <div className={styles.statValue}>Auto</div>
          </div>
        </div>

        {/* Item 8: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item8}`}>
          <span className={styles.flexLabel}>flex: 1 1 20%</span>
          <div className={styles.itemTitle}>弹性</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>🎯</div>
            <div className={styles.statValue}>Flex</div>
          </div>
        </div>

        {/* Item 9: 横条 - flex-basis: 100% */}
        <div className={`${styles.flexItem} ${styles.item9}`}>
          <span className={styles.flexLabel}>flex: 1 1 100%</span>
          <div className={styles.itemTitle}>Flexbox 核心概念</div>
          <div className={styles.itemContent}>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 150 }}>
                <strong style={{ color: 'var(--accent-purple)' }}>flex-grow</strong>
                <div style={{ fontSize: 12, marginTop: 4 }}>定义元素如何分配剩余空间</div>
              </div>
              <div style={{ flex: 1, minWidth: 150 }}>
                <strong style={{ color: 'var(--accent-purple)' }}>flex-shrink</strong>
                <div style={{ fontSize: 12, marginTop: 4 }}>定义元素如何收缩</div>
              </div>
              <div style={{ flex: 1, minWidth: 150 }}>
                <strong style={{ color: 'var(--accent-purple)' }}>flex-basis</strong>
                <div style={{ fontSize: 12, marginTop: 4 }}>定义元素的初始大小</div>
              </div>
            </div>
          </div>
        </div>

        {/* Item 10: 中等卡片 - flex-grow: 2 */}
        <div className={`${styles.flexItem} ${styles.item10}`}>
          <span className={styles.flexLabel}>flex: 2 1 35%</span>
          <div className={styles.itemTitle}>Flexbox 优势</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>✨</div>
            <ul className={styles.list}>
              <li className={styles.listItem}>内容驱动：大小由内容决定</li>
              <li className={styles.listItem}>自动换行：flex-wrap 自动处理</li>
              <li className={styles.listItem}>灵活对齐：多种对齐选项</li>
              <li className={styles.listItem}>顺序控制：order 改变顺序</li>
            </ul>
          </div>
        </div>

        {/* Item 11: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item11}`}>
          <span className={styles.flexLabel}>flex: 1 1 20%</span>
          <div className={styles.itemTitle}>响应式</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>📱</div>
            <div className={styles.statValue}>100%</div>
          </div>
        </div>

        {/* Item 12: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item12}`}>
          <span className={styles.flexLabel}>flex: 1 1 20%</span>
          <div className={styles.itemTitle}>灵活</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>🔄</div>
            <div className={styles.statValue}>Wrap</div>
          </div>
        </div>

        {/* Item 13: 小卡片 - flex-grow: 1 */}
        <div className={`${styles.flexItem} ${styles.item13}`}>
          <span className={styles.flexLabel}>flex: 1 1 20%</span>
          <div className={styles.itemTitle}>对齐</div>
          <div className={styles.itemContent}>
            <div className={styles.icon}>⚖️</div>
            <div className={styles.statValue}>Align</div>
          </div>
        </div>
      </div>
    </div>
  )
}
