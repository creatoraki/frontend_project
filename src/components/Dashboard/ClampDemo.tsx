import styles from './ClampDemo.module.css'

interface ClampDemoProps {
  showValues?: boolean
}

export function ClampDemo({ showValues = false }: ClampDemoProps) {
  return (
    <div className={styles.clampDemo}>
      <div className={`${styles.clampContainer} ${showValues ? styles.showValues : ''}`}>
        {/* Card 1: 大标题区域 - 展示 clamp 字体大小 */}
        <div className={`${styles.card} ${styles.card1}`}>
          <div className={styles.cardTitle}>Clamp 流式排版</div>
          <div className={styles.cardContent}>
            <p className={styles.fluidText}>
              clamp() 函数实现流式缩放，所有尺寸在最小值和最大值之间平滑过渡，无需媒体查询。
            </p>
            <div className={styles.tagList}>
              <span className={styles.tag}>font-size</span>
              <span className={styles.tag}>padding</span>
              <span className={styles.tag}>margin</span>
              <span className={styles.tag}>width</span>
              <span className={styles.tag}>gap</span>
              <span className={styles.tag}>border-radius</span>
            </div>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              font-size: clamp(20px, 3vw, 32px)
            </div>
          )}
        </div>

        {/* Card 2: 响应式字体 */}
        <div className={`${styles.card} ${styles.card2}`}>
          <div className={styles.cardTitle}>响应式字体</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>📝</div>
            <div className={styles.statValue}>Aa</div>
            <p className={styles.description}>
              字体大小随视口宽度平滑变化，保持可读性
            </p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              font-size: clamp(14px, 2vw, 24px)
            </div>
          )}
        </div>

        {/* Card 3: 响应式间距 */}
        <div className={`${styles.card} ${styles.card3}`}>
          <div className={styles.cardTitle}>响应式间距</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>📏</div>
            <div className={styles.statValue}>24px</div>
            <p className={styles.description}>
              padding 和 margin 自动调整
            </p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              padding: clamp(12px, 2vw, 32px)
            </div>
          )}
        </div>

        {/* Card 4: 响应式宽度 */}
        <div className={`${styles.card} ${styles.card4}`}>
          <div className={styles.cardTitle}>响应式宽度</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>↔️</div>
            <div className={styles.statValue}>Auto</div>
            <p className={styles.description}>
              容器宽度在范围内自适应
            </p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              width: clamp(200px, 50%, 600px)
            </div>
          )}
        </div>

        {/* Card 5: 流式标题 */}
        <div className={`${styles.card} ${styles.card5}`}>
          <div className={styles.cardTitle}>流式标题</div>
          <div className={styles.cardContent}>
            <h1 className={styles.fluidHeading}>H1</h1>
            <h2 className={styles.fluidSubheading}>H2</h2>
            <h3 className={styles.fluidSmall}>H3</h3>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              H1: clamp(24px, 4vw, 48px)
            </div>
          )}
        </div>

        {/* Card 6: 响应式圆角 */}
        <div className={`${styles.card} ${styles.card6}`}>
          <div className={styles.cardTitle}>响应式圆角</div>
          <div className={styles.cardContent}>
            <div className={styles.roundedBox}>
              <div className={styles.icon}>⬜</div>
              <p className={styles.description}>
                border-radius 随容器大小变化
              </p>
            </div>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              border-radius: clamp(8px, 2vw, 24px)
            </div>
          )}
        </div>

        {/* Card 7: 响应式 Gap */}
        <div className={`${styles.card} ${styles.card7}`}>
          <div className={styles.cardTitle}>响应式 Gap</div>
          <div className={styles.cardContent}>
            <div className={styles.gapDemo}>
              <div className={styles.gapItem}>1</div>
              <div className={styles.gapItem}>2</div>
              <div className={styles.gapItem}>3</div>
              <div className={styles.gapItem}>4</div>
            </div>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              gap: clamp(8px, 1.5vw, 20px)
            </div>
          )}
        </div>

        {/* Card 8: 综合应用 */}
        <div className={`${styles.card} ${styles.card8}`}>
          <div className={styles.cardTitle}>Clamp 优势</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>✨</div>
            <ul className={styles.list}>
              <li className={styles.listItem}>平滑缩放：无断点跳跃</li>
              <li className={styles.listItem}>自动限制：避免极端值</li>
              <li className={styles.listItem}>代码简洁：减少媒体查询</li>
              <li className={styles.listItem}>纯 CSS：无需 JavaScript</li>
            </ul>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              多属性组合使用 clamp()
            </div>
          )}
        </div>

        {/* Card 9: 横条 - 展示 clamp 在不同属性的应用 */}
        <div className={`${styles.card} ${styles.card9}`}>
          <div className={styles.cardTitle}>Clamp 应用场景</div>
          <div className={styles.cardContent}>
            <div className={styles.scenarioGrid}>
              <div className={styles.scenarioItem}>
                <strong>字体大小</strong>
                <code>clamp(14px, 2vw, 24px)</code>
              </div>
              <div className={styles.scenarioItem}>
                <strong>容器宽度</strong>
                <code>clamp(300px, 90%, 1200px)</code>
              </div>
              <div className={styles.scenarioItem}>
                <strong>间距</strong>
                <code>clamp(1rem, 3vw, 3rem)</code>
              </div>
              <div className={styles.scenarioItem}>
                <strong>行高</strong>
                <code>clamp(1.4, 1.5, 1.8)</code>
              </div>
            </div>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              width: clamp(100%, 100%, 100%)
            </div>
          )}
        </div>

        {/* Card 10: 迷你图表 */}
        <div className={`${styles.card} ${styles.card10}`}>
          <div className={styles.cardTitle}>视口响应</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>📊</div>
            <div className={styles.miniChart}>
              <div className={styles.miniBar} style={{ height: '40%' }} />
              <div className={styles.miniBar} style={{ height: '60%' }} />
              <div className={styles.miniBar} style={{ height: '80%' }} />
              <div className={styles.miniBar} style={{ height: '95%' }} />
            </div>
            <p className={styles.description}>
              所有尺寸随视口动态调整
            </p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              height: clamp(40px, 8vh, 100px)
            </div>
          )}
        </div>

        {/* Card 11-13: 小卡片展示不同 clamp 值 */}
        <div className={`${styles.card} ${styles.card11}`}>
          <div className={styles.cardTitle}>最小值</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>⬇️</div>
            <div className={styles.statValue}>16px</div>
            <p className={styles.description}>保证最小可读性</p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              MIN: 16px
            </div>
          )}
        </div>

        <div className={`${styles.card} ${styles.card12}`}>
          <div className={styles.cardTitle}>首选值</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>🎯</div>
            <div className={styles.statValue}>4vw</div>
            <p className={styles.description}>视口相对单位</p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              VAL: 4vw
            </div>
          )}
        </div>

        <div className={`${styles.card} ${styles.card13}`}>
          <div className={styles.cardTitle}>最大值</div>
          <div className={styles.cardContent}>
            <div className={styles.icon}>⬆️</div>
            <div className={styles.statValue}>32px</div>
            <p className={styles.description}>避免过大</p>
          </div>
          {showValues && (
            <div className={styles.valueLabel}>
              MAX: 32px
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
