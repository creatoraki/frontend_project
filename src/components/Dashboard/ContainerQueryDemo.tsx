import styles from './ContainerQueryDemo.module.css'

interface ContainerQueryDemoProps {
  showBreakpoints?: boolean
}

export function ContainerQueryDemo({ showBreakpoints = false }: ContainerQueryDemoProps) {
  return (
    <div className={styles.cqDemo}>
      <div className={`${styles.cqContainer} ${showBreakpoints ? styles.showBreakpoints : ''}`}>
        {/* 容器 1: 大容器 - 展示完整布局 */}
        <div className={`${styles.container} ${styles.container1}`}>
          <div className={styles.containerLabel}>大容器 (100%)</div>
          <div className={styles.responsiveCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>📊</div>
              <div className={styles.cardHeaderText}>
                <div className={styles.cardTitle}>响应式卡片</div>
                <div className={styles.cardSubtitle}>Container Query 驱动</div>
              </div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardStats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>1,234</div>
                  <div className={styles.statLabel}>用户数</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>89%</div>
                  <div className={styles.statLabel}>活跃率</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>456</div>
                  <div className={styles.statLabel}>订单数</div>
                </div>
              </div>
              <div className={styles.cardDescription}>
                这个卡片会根据容器宽度自动调整布局。在大容器中显示完整信息，在小容器中自动简化。
              </div>
            </div>
            {showBreakpoints && (
              <div className={styles.breakpointLabel}>
                &gt;= 600px: 完整布局
              </div>
            )}
          </div>
        </div>

        {/* 容器 2: 中等容器 - 展示中等布局 */}
        <div className={`${styles.container} ${styles.container2}`}>
          <div className={styles.containerLabel}>中容器 (60%)</div>
          <div className={styles.responsiveCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>📊</div>
              <div className={styles.cardHeaderText}>
                <div className={styles.cardTitle}>响应式卡片</div>
                <div className={styles.cardSubtitle}>Container Query 驱动</div>
              </div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardStats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>1,234</div>
                  <div className={styles.statLabel}>用户数</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>89%</div>
                  <div className={styles.statLabel}>活跃率</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>456</div>
                  <div className={styles.statLabel}>订单数</div>
                </div>
              </div>
              <div className={styles.cardDescription}>
                这个卡片会根据容器宽度自动调整布局。在大容器中显示完整信息，在小容器中自动简化。
              </div>
            </div>
            {showBreakpoints && (
              <div className={styles.breakpointLabel}>
                400-599px: 中等布局
              </div>
            )}
          </div>
        </div>

        {/* 容器 3: 小容器 - 展示紧凑布局 */}
        <div className={`${styles.container} ${styles.container3}`}>
          <div className={styles.containerLabel}>小容器 (35%)</div>
          <div className={styles.responsiveCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>📊</div>
              <div className={styles.cardHeaderText}>
                <div className={styles.cardTitle}>响应式卡片</div>
                <div className={styles.cardSubtitle}>Container Query 驱动</div>
              </div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardStats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>1,234</div>
                  <div className={styles.statLabel}>用户数</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>89%</div>
                  <div className={styles.statLabel}>活跃率</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>456</div>
                  <div className={styles.statLabel}>订单数</div>
                </div>
              </div>
              <div className={styles.cardDescription}>
                这个卡片会根据容器宽度自动调整布局。在大容器中显示完整信息，在小容器中自动简化。
              </div>
            </div>
            {showBreakpoints && (
              <div className={styles.breakpointLabel}>
                200-399px: 紧凑布局
              </div>
            )}
          </div>
        </div>

        {/* 容器 4: 超小容器 - 展示最小布局 */}
        <div className={`${styles.container} ${styles.container4}`}>
          <div className={styles.containerLabel}>超小容器 (20%)</div>
          <div className={styles.responsiveCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>📊</div>
              <div className={styles.cardHeaderText}>
                <div className={styles.cardTitle}>响应式卡片</div>
                <div className={styles.cardSubtitle}>Container Query 驱动</div>
              </div>
            </div>
            <div className={styles.cardContent}>
              <div className={styles.cardStats}>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>1,234</div>
                  <div className={styles.statLabel}>用户数</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>89%</div>
                  <div className={styles.statLabel}>活跃率</div>
                </div>
                <div className={styles.statItem}>
                  <div className={styles.statValue}>456</div>
                  <div className={styles.statLabel}>订单数</div>
                </div>
              </div>
              <div className={styles.cardDescription}>
                这个卡片会根据容器宽度自动调整布局。在大容器中显示完整信息，在小容器中自动简化。
              </div>
            </div>
            {showBreakpoints && (
              <div className={styles.breakpointLabel}>
                &lt; 200px: 最小布局
              </div>
            )}
          </div>
        </div>

        {/* 说明区域 */}
        <div className={`${styles.container} ${styles.containerExplanation}`}>
          <div className={styles.explanation}>
            <div className={styles.explanationTitle}>✨ Container Queries 核心优势</div>
            <div className={styles.explanationContent}>
              <div className={styles.advantageList}>
                <div className={styles.advantageItem}>
                  <div className={styles.advantageIcon}>🎯</div>
                  <div className={styles.advantageText}>
                    <strong>组件级响应式</strong>
                    <p>同一个组件在不同容器中自动适配，无需关心外部布局</p>
                  </div>
                </div>
                <div className={styles.advantageItem}>
                  <div className={styles.advantageIcon}>🔄</div>
                  <div className={styles.advantageText}>
                    <strong>真正可复用</strong>
                    <p>组件不依赖视口大小，可以在任何位置使用</p>
                  </div>
                </div>
                <div className={styles.advantageItem}>
                  <div className={styles.advantageIcon}>📦</div>
                  <div className={styles.advantageText}>
                    <strong>更符合组件化</strong>
                    <p>每个组件独立响应，更符合现代前端开发思维</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 对比示例 */}
        <div className={`${styles.container} ${styles.containerComparison}`}>
          <div className={styles.comparison}>
            <div className={styles.comparisonTitle}>📊 Container Query vs Media Query</div>
            <div className={styles.comparisonGrid}>
              <div className={styles.comparisonItem}>
                <div className={styles.comparisonLabel}>Media Query</div>
                <div className={styles.comparisonDesc}>
                  基于<strong>视口宽度</strong>，同一视口下所有组件使用相同断点
                </div>
                <div className={styles.comparisonCode}>
                  @media (min-width: 768px)
                </div>
              </div>
              <div className={styles.comparisonItem}>
                <div className={styles.comparisonLabel}>Container Query</div>
                <div className={styles.comparisonDesc}>
                  基于<strong>容器宽度</strong>，每个组件根据自身容器独立响应
                </div>
                <div className={styles.comparisonCode}>
                  @container (min-width: 400px)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
