import styles from './MediaQueryDemo.module.css'

export function MediaQueryDemo() {
  return (
    <div className={styles.mediaQueryDemo}>
      {/* 标题区域 */}
      <div className={styles.header}>
        <h2 className={styles.title}>媒体查询响应式布局演示</h2>
        <p className={styles.description}>
          使用传统布局方式（float、inline-block）+ 媒体查询实现响应式设计
          <br />
          调整浏览器窗口大小观察布局变化：桌面端（4列）→ 平板（2列）→ 手机（1列）
        </p>
      </div>

      {/* 统计卡片区域 - 使用 float 布局 */}
      <div className={styles.statsSection}>
        <div className={styles.statCard}>
          <div className={styles.statCardInner}>
            <div className={styles.statIcon}>👥</div>
            <div className={styles.statLabel}>总用户数</div>
            <div className={styles.statValue}>128,456</div>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardInner}>
            <div className={styles.statIcon}>📦</div>
            <div className={styles.statLabel}>总订单数</div>
            <div className={styles.statValue}>45,678</div>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardInner}>
            <div className={styles.statIcon}>💰</div>
            <div className={styles.statLabel}>总收入</div>
            <div className={styles.statValue}>¥1.2M</div>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statCardInner}>
            <div className={styles.statIcon}>📈</div>
            <div className={styles.statLabel}>增长率</div>
            <div className={styles.statValue}>+23.5%</div>
          </div>
        </div>
      </div>

      {/* 内容区域 - 使用 float 布局（主内容 + 侧边栏） */}
      <div className={styles.contentSection}>
        {/* 主内容区 */}
        <div className={styles.mainContent}>
          <div className={styles.articleCard}>
            <h3 className={styles.articleTitle}>什么是媒体查询？</h3>
            <div className={styles.articleMeta}>发布时间：2024-01-15 | 作者：前端开发者</div>
            <div className={styles.articleContent}>
              媒体查询（Media Queries）是 CSS3 引入的一项强大功能，允许开发者根据设备特性（如屏幕宽度、高度、方向等）应用不同的样式规则。
              通过定义断点（Breakpoints），可以在不同屏幕尺寸下展示不同的布局，实现真正的响应式设计。
              这个demo使用传统的 float 和 inline-block 布局方式，结合媒体查询实现响应式效果。
            </div>
          </div>

          <div className={styles.articleCard}>
            <h3 className={styles.articleTitle}>传统布局方式的优势</h3>
            <div className={styles.articleMeta}>发布时间：2024-01-14 | 作者：CSS专家</div>
            <div className={styles.articleContent}>
              在 Flexbox 和 Grid 出现之前，float 和 inline-block 是实现多列布局的主要方式。
              虽然现代布局技术更加强大，但理解传统布局方式有助于：
              1) 维护老项目代码；2) 理解浏览器兼容性；3) 掌握 CSS 布局的演进历史。
              媒体查询与传统布局的结合，展示了响应式设计的核心思想。
            </div>
          </div>

          <div className={styles.articleCard}>
            <h3 className={styles.articleTitle}>响应式断点选择</h3>
            <div className={styles.articleMeta}>发布时间：2024-01-13 | 作者：UI设计师</div>
            <div className={styles.articleContent}>
              选择合适的断点是响应式设计的关键。常见的断点包括：
              手机竖屏（&lt; 576px）、手机横屏（≥ 576px）、平板（≥ 768px）、小桌面（≥ 992px）、桌面（≥ 1200px）、大屏（≥ 1400px）。
              本demo在不同断点下会自动调整布局：桌面端显示4列统计卡片和左右分栏，平板端显示2列和上下分栏，手机端显示单列布局。
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className={styles.sidebar}>
          <div className={styles.widget}>
            <h4 className={styles.widgetTitle}>热门文章</h4>
            <ul className={styles.widgetList}>
              <li className={styles.widgetListItem}>CSS 媒体查询完全指南</li>
              <li className={styles.widgetListItem}>响应式设计最佳实践</li>
              <li className={styles.widgetListItem}>移动优先开发策略</li>
              <li className={styles.widgetListItem}>断点选择的艺术</li>
              <li className={styles.widgetListItem}>传统布局 vs 现代布局</li>
            </ul>
          </div>

          <div className={styles.widget}>
            <h4 className={styles.widgetTitle}>分类标签</h4>
            <ul className={styles.widgetList}>
              <li className={styles.widgetListItem}>前端开发 (128)</li>
              <li className={styles.widgetListItem}>CSS技巧 (96)</li>
              <li className={styles.widgetListItem}>响应式设计 (84)</li>
              <li className={styles.widgetListItem}>移动端开发 (72)</li>
              <li className={styles.widgetListItem}>浏览器兼容 (56)</li>
            </ul>
          </div>

          <div className={styles.widget}>
            <h4 className={styles.widgetTitle}>最新评论</h4>
            <ul className={styles.widgetList}>
              <li className={styles.widgetListItem}>张三：这篇文章写得很好</li>
              <li className={styles.widgetListItem}>李四：学到了很多知识</li>
              <li className={styles.widgetListItem}>王五：感谢分享</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 图片网格区域 - 使用 inline-block 布局 */}
      <div className={styles.gallerySection}>
        <div className={styles.galleryItem}>
          <div className={styles.galleryItemInner}>
            <div className={styles.galleryImage} style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }} />
            <div className={styles.galleryCaption}>桌面端布局展示</div>
          </div>
        </div>
        <div className={styles.galleryItem}>
          <div className={styles.galleryItemInner}>
            <div className={styles.galleryImage} style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }} />
            <div className={styles.galleryCaption}>平板端布局展示</div>
          </div>
        </div>
        <div className={styles.galleryItem}>
          <div className={styles.galleryItemInner}>
            <div className={styles.galleryImage} style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }} />
            <div className={styles.galleryCaption}>移动端布局展示</div>
          </div>
        </div>
        <div className={styles.galleryItem}>
          <div className={styles.galleryItemInner}>
            <div className={styles.galleryImage} style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }} />
            <div className={styles.galleryCaption}>响应式设计原理</div>
          </div>
        </div>
        <div className={styles.galleryItem}>
          <div className={styles.galleryItemInner}>
            <div className={styles.galleryImage} style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }} />
            <div className={styles.galleryCaption}>媒体查询语法</div>
          </div>
        </div>
        <div className={styles.galleryItem}>
          <div className={styles.galleryItemInner}>
            <div className={styles.galleryImage} style={{ background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }} />
            <div className={styles.galleryCaption}>断点选择策略</div>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <div className={styles.footer}>
        © 2024 媒体查询响应式布局演示 | 使用 float + inline-block + @media 实现
      </div>
    </div>
  )
}
