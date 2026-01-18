import { useState, useEffect, useRef } from 'react'
import { Tabs, CodeBlock, ProsConsTable, PrincipleCard, Formula } from '../../components/Teaching'
import { ScaleDashboard } from '../../components/Dashboard'
import styles from './ScaleSolution.module.css'

const jsCode = `function setScale() {
  const designWidth = 2150;  // 设计稿宽度 (2K分辨率实际可用空间)
  const designHeight = 813; // 设计稿高度 (2K分辨率实际可用空间)
  const container = document.getElementById('dashboard');

  // 计算宽高缩放比例
  const scaleX = window.innerWidth / designWidth;
  const scaleY = window.innerHeight / designHeight;

  // 方案1: 保持比例缩放 - 取较小值，等比缩放
  const scale = Math.min(scaleX, scaleY);
  container.style.transform = \`scale(\${scale})\`;
  // 效果：等比缩放，内容完整显示，保持宽高比，无滚动条

  // 方案2: 宽高各自缩放 - 宽高使用不同比例，非等比缩放
  // container.style.transform = \`scale(\${scaleX}, \${scaleY})\`;
  // 效果：非等比缩放，铺满容器，内容可能变形，无滚动条
}

window.addEventListener('resize', setScale);
setScale();`

const cssCode = `/* 外层容器 - 固定尺寸，隐藏溢出 */
.wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;  /* 确保无滚动条 */
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 内容容器 - 使用设计稿固定 px 尺寸 (2K分辨率实际可用空间) */
.dashboard-container {
  width: 2150px;
  height: 813px;
  transform-origin: center center;
  position: relative;
  overflow: hidden;  /* 防止内容溢出 */
  border: 2px solid var(--accent-cyan);  /* 边框让缩放区域更直观 */
}

/* 内部元素使用设计稿原始 px 尺寸 */
.stat-card {
  width: 506px;
  height: 180px;
  padding: 27px;
  border-radius: 13px;
}

.stat-value {
  font-size: 40px;
  font-weight: 600;
}

/* 通过 JavaScript 动态设置 scale */
.dashboard-container {
  transform: scale(var(--scale-ratio));
}`

const prosConsData = {
  pros: [
    '开发效率极高：按设计稿原始尺寸 1:1 开发，无需任何单位换算',
    '完美兼容组件库：支持 Ant Design、Element UI 等第三方组件库，无需覆盖样式',
    '视觉效果一致：不同分辨率下通过缩放保持完全一致的视觉效果',
    '布局稳定可控：固定尺寸布局，不会出现响应式布局的错位问题',
    '两种缩放策略：支持保持比例缩放、宽高各自缩放两种模式',
  ],
  cons: [
    '缩放模糊问题：缩小时（scale < 0.7）文字和细线会出现模糊、发虚。这是浏览器"先渲染后缩放"的渲染机制导致的，像素重采样时会丢失边缘细节。scale < 0.5 时非常模糊，几乎无法阅读。可通过限制最小缩放比例、使用 SVG 图表等方式缓解（详见"原理讲解"tab）',
    '非真正响应式：整体缩放而非布局重排，无法实现移动端/PC端不同布局',
    '极端比例体验差：容器宽高比与设计稿差异大时，会出现大量留白或内容被裁剪',
    '需要 JavaScript：必须通过 JS 动态计算缩放比例，无法纯 CSS 实现',
    '事件坐标换算：如果需要精确的鼠标/触摸坐标，需要根据缩放比例换算',
  ],
  bestFor: '数据大屏、展厅展示、固定比例看板、会议演示、使用第三方组件库的大屏项目',
  notFor: '移动端应用、内容型网站（博客/新闻/电商）、需要响应式布局的多端应用、对文字清晰度要求极高的阅读类应用',
}

type ScaleMode = 'contain' | 'cover'

export default function ScaleSolution() {
  const [activeTab, setActiveTab] = useState('demo')
  const [scaleMode, setScaleMode] = useState<ScaleMode>('contain')
  const [scale, setScale] = useState({ x: 1, y: 1, final: 1 })
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateScale = () => {
      if (!wrapperRef.current) return
      const wrapper = wrapperRef.current
      const designWidth = 2150
      const designHeight = 813

      const scaleX = wrapper.clientWidth / designWidth
      const scaleY = wrapper.clientHeight / designHeight

      let finalScale = 1
      if (scaleMode === 'contain') {
        // 保持比例：取较小值，确保内容完全可见，无滚动条
        finalScale = Math.min(scaleX, scaleY)
      } else if (scaleMode === 'cover') {
        // 铺满屏幕：取较大值，内容可能被裁剪，但无滚动条
        finalScale = Math.max(scaleX, scaleY)
      }

      setScale({ x: scaleX, y: scaleY, final: finalScale })
    }

    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [scaleMode])

  const getTransform = () => {
    if (scaleMode === 'contain') {
      return `scale(${scale.final})`
    }
    return `scale(${scale.x}, ${scale.y})`
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>scale 缩放方案</h1>
        <p className={styles.subtitle}>使用 CSS transform scale 对整个容器进行等比缩放，设计稿基准为2K分辨率实际可用空间（2150×813），在2K屏幕下以原始尺寸显示</p>
      </div>

      <Tabs
        items={[
          { key: 'demo', label: '效果演示' },
          { key: 'principle', label: '原理讲解' },
          { key: 'scenarios', label: '适用场景' },
          { key: 'analysis', label: '优劣分析' },
        ]}
        activeKey={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === 'demo' && (
        <div className={styles.demoContainer}>
          <div className={styles.demoHeader}>
            <span className={styles.demoTitle}>数据看板 Demo（scale 缩放实现）</span>
            <div className={styles.demoActions}>
              <span className={styles.actionBtn}>
                容器: {wrapperRef.current?.clientWidth.toFixed(0) || 0}×{wrapperRef.current?.clientHeight.toFixed(0) || 0}
              </span>
              <span className={styles.actionBtn}>
                scaleX: {scale.x.toFixed(4)} | scaleY: {scale.y.toFixed(4)}
              </span>
              <span className={styles.actionBtn}>
                最终缩放: {scale.final.toFixed(4)}
              </span>
              <div className={styles.modeSelector}>
                <button
                  className={`${styles.modeBtn} ${scaleMode === 'contain' ? styles.active : ''}`}
                  onClick={() => setScaleMode('contain')}
                >
                  保持比例缩放
                </button>
                <button
                  className={`${styles.modeBtn} ${scaleMode === 'cover' ? styles.active : ''}`}
                  onClick={() => setScaleMode('cover')}
                >
                  宽高各自缩放
                </button>
              </div>
            </div>
          </div>
          <div className={styles.scaleWrapper} ref={wrapperRef}>
            <div
              className={styles.scaleDashboardContainer}
              style={{ transform: getTransform() }}
            >
              <ScaleDashboard />
            </div>
          </div>
          <p style={{ marginTop: 16, color: '#999', fontSize: 13, flexShrink: 0 }}>
            提示：青色边框是缩放容器边界。设计稿2150×813，在2K屏幕下scale=1。调整浏览器大小观察scaleX和scaleY的变化
          </p>
        </div>
      )}

      {activeTab === 'principle' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="核心原理">
            <p>
              scale 方案的核心是使用 CSS <strong>transform: scale()</strong> 对整个容器进行缩放。
              开发时按照设计稿的原始尺寸（如 2150×813）使用固定 px 单位编写样式，
              运行时通过 JavaScript 计算当前容器尺寸与设计稿尺寸的比例，动态设置 scale 值。
            </p>
            <p style={{ marginTop: 12 }}>
              <strong>关键特点：</strong>
            </p>
            <ul style={{ marginLeft: 20, marginTop: 8, lineHeight: 1.8 }}>
              <li>设计稿尺寸固定，开发时 1:1 还原设计稿，无需单位换算</li>
              <li>通过 transform: scale() 整体缩放，保持所有元素的相对位置和比例</li>
              <li>缩放是视觉层面的，DOM 结构和布局不变，只是渲染尺寸改变</li>
              <li>在目标分辨率下 scale=1 时，以原始尺寸显示，其他分辨率按比例缩放</li>
            </ul>
          </PrincipleCard>

          <PrincipleCard title="两种缩放策略">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>保持比例缩放（Contain）</div>
                  <div className={styles.stepDesc}>
                    <strong>算法：</strong>scale = Math.min(scaleX, scaleY)<br />
                    <strong>效果：</strong>等比缩放，取宽高缩放比例中的较小值，确保内容完整显示在容器内，保持宽高比不变。
                    容器宽高比与设计稿不同时，会在某个方向上出现留白。<br />
                    <strong>适用：</strong>需要完整展示所有内容，不能裁剪，不能变形的场景（最常用）
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>宽高各自缩放（Cover）</div>
                  <div className={styles.stepDesc}>
                    <strong>算法：</strong>transform: scale(scaleX, scaleY) - 宽高使用不同缩放比例<br />
                    <strong>效果：</strong>非等比缩放，宽度和高度分别适配容器，内容会变形（拉伸或压缩），但能完全填满容器。<br />
                    <strong>适用：</strong>需要填满容器，可以接受内容变形的场景（较少使用）
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="计算公式">
            <Formula>
              scaleX = 容器实际宽度 / 设计稿宽度
            </Formula>
            <Formula>
              scaleY = 容器实际高度 / 设计稿高度
            </Formula>
            <p style={{ marginTop: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              <strong>保持比例缩放：</strong>scale = Math.min(scaleX, scaleY) - 取较小值，等比缩放<br />
              <strong>宽高各自缩放：</strong>scale(scaleX, scaleY) - 宽高分别缩放，非等比
            </p>
          </PrincipleCard>

          <PrincipleCard title="实现步骤">
            <div className={styles.stepList}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>确定设计稿基准尺寸</div>
                  <div className={styles.stepDesc}>
                    根据目标分辨率确定设计稿尺寸（如 2K 分辨率实际可用空间 2150×813）。
                    这个尺寸将作为开发时的固定尺寸，在目标分辨率下 scale=1。
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>使用固定 px 单位开发</div>
                  <div className={styles.stepDesc}>
                    所有元素使用设计稿的原始 px 尺寸，无需换算。
                    容器设置固定宽高（如 width: 2150px; height: 813px），
                    内部元素按设计稿 1:1 编写样式。
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>JavaScript 动态计算缩放比例</div>
                  <div className={styles.stepDesc}>
                    监听窗口 resize 事件，获取容器实际尺寸，计算 scaleX 和 scaleY，
                    根据选择的缩放策略计算最终 scale 值，设置 transform: scale()。
                  </div>
                </div>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>4</div>
                <div className={styles.stepContent}>
                  <div className={styles.stepTitle}>设置 transform-origin</div>
                  <div className={styles.stepDesc}>
                    设置 transform-origin: center center（或其他值）控制缩放中心点。
                    通常使用 center center 让内容居中缩放。
                  </div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="算法对比示例">
            <p style={{ marginBottom: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              假设设计稿 2150×813，实际容器 2150×813（2K分辨率实际可用空间）：
            </p>
            <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
              <li>
                <strong>scaleX</strong> = 2150 / 2150 = 1.000<br />
                <strong>scaleY</strong> = 813 / 813 = 1.000
              </li>
              <li style={{ marginTop: 8 }}>
                <strong>保持比例缩放：</strong>Math.min(1.000, 1.000) = 1.000<br />
                结果：原始尺寸显示（100%），正好填满容器，无留白，无变形
              </li>
              <li style={{ marginTop: 8 }}>
                <strong>宽高各自缩放：</strong>scale(1.000, 1.000)<br />
                结果：原始尺寸显示，效果同上（因为比例相同）
              </li>
            </ul>
            <p style={{ marginTop: 16, marginBottom: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              假设设计稿 2150×813，实际容器 1075×406（50%缩放）：
            </p>
            <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
              <li>
                <strong>scaleX</strong> = 1075 / 2150 = 0.500<br />
                <strong>scaleY</strong> = 406 / 813 = 0.500
              </li>
              <li style={{ marginTop: 8 }}>
                <strong>保持比例缩放：</strong>Math.min(0.500, 0.500) = 0.500<br />
                结果：等比缩放到50%，正好填满容器，视觉效果与2K下一致
              </li>
              <li style={{ marginTop: 8 }}>
                <strong>宽高各自缩放：</strong>scale(0.500, 0.500)<br />
                结果：缩放到50%，效果同上（因为比例相同）
              </li>
            </ul>
            <p style={{ marginTop: 16, marginBottom: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              假设设计稿 2150×813，实际容器 1600×1200（4:3比例）：
            </p>
            <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
              <li>
                <strong>scaleX</strong> = 1600 / 2150 = 0.744<br />
                <strong>scaleY</strong> = 1200 / 813 = 1.476
              </li>
              <li style={{ marginTop: 8 }}>
                <strong>保持比例缩放：</strong>Math.min(0.744, 1.476) = 0.744<br />
                结果：等比缩放，宽度铺满，上下有留白
              </li>
              <li style={{ marginTop: 8 }}>
                <strong>宽高各自缩放：</strong>scale(0.744, 1.476)<br />
                结果：非等比缩放，宽度被压缩、高度被拉伸，内容变形但铺满容器
              </li>
            </ul>
          </PrincipleCard>

          <PrincipleCard title="JavaScript 代码">
            <CodeBlock code={jsCode} language="javascript" title="setScale.js" />
          </PrincipleCard>

          <PrincipleCard title="CSS 代码">
            <CodeBlock code={cssCode} language="css" title="dashboard.css" />
          </PrincipleCard>

          <PrincipleCard title="缩放模糊问题详解">
            <p style={{ marginBottom: 12, fontSize: 14, color: 'var(--text-secondary)' }}>
              使用 transform: scale() 缩小内容时，文字、细线、图标等元素可能出现模糊、发虚的现象。
              这是浏览器渲染机制的固有限制，需要理解其原理才能合理应对。
            </p>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                🔍 问题现象
              </h4>
              <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
                <li>文字边缘模糊、发虚，尤其是小字号（12px、14px）</li>
                <li>1px 细线条变粗、变虚或完全消失</li>
                <li>图标细节丢失，边缘不清晰</li>
                <li>整体画面不够锐利，像是加了一层模糊滤镜</li>
              </ul>
            </div>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                ⚙️ 根本原因：浏览器渲染机制
              </h4>
              <div className={styles.stepList}>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>先渲染后缩放</div>
                    <div className={styles.stepDesc}>
                      浏览器先按原始尺寸（如 2150×813）将整个页面渲染成一个位图（bitmap），
                      包括文字、边框、背景等所有元素。此时文字是清晰的，因为是按原始尺寸渲染。
                    </div>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>像素重采样</div>
                    <div className={styles.stepDesc}>
                      然后对这个位图进行缩放（如缩小到 50%），需要进行像素插值计算。
                      缩小时，多个原始像素需要合并成一个新像素，浏览器使用插值算法（双线性、双三次等）计算新像素的颜色值。
                    </div>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>精度损失</div>
                    <div className={styles.stepDesc}>
                      插值算法会对边缘进行平滑处理（抗锯齿），导致黑白分明的文字边缘变成灰色过渡，
                      视觉上就是"模糊"。这是算法特性，不是 bug，目的是让缩放后的图像看起来更平滑。
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                📊 为什么缩小比放大更容易模糊？
              </h4>
              <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
                <li>
                  <strong>缩小（scale &lt; 1）：</strong>多个像素合并成一个，信息丢失。
                  例如一个 16px 的文字缩小到 50%，变成 8px，原本 16 个像素的信息要压缩到 8 个像素，
                  边缘细节被平滑处理，导致模糊。
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>放大（scale &gt; 1）：</strong>一个像素拆分成多个，虽然会有锯齿和颗粒感，
                  但文字轮廓相对清晰，因为没有信息丢失，只是放大了原有的像素。
                </li>
              </ul>
            </div>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                ⚠️ 什么情况下模糊最明显？
              </h4>
              <ul style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginLeft: 20 }}>
                <li>
                  <strong>缩放比例小：</strong>scale &lt; 0.7 时模糊明显，scale &lt; 0.5 时非常模糊，
                  scale &lt; 0.3 时几乎无法阅读
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>小字号文字：</strong>12px、14px 的文字缩小后更容易模糊，
                  因为本身像素就少，缩小后信息损失更严重
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>细线条：</strong>1px 的边框、分割线缩小到 0.5px 后可能消失或变虚，
                  因为不足一个物理像素
                </li>
                <li style={{ marginTop: 8 }}>
                  <strong>非整数缩放比例：</strong>如 0.73、0.86 等，比整数倍（0.5、0.75）更容易模糊，
                  因为像素对齐困难
                </li>
              </ul>
            </div>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                💡 缓解方案
              </h4>

              <div className={styles.stepList}>
                <div className={styles.step}>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>方案1：限制最小缩放比例（推荐）</div>
                    <div className={styles.stepDesc}>
                      <strong>原理：</strong>避免过度缩小导致的严重模糊<br />
                      <strong>代码：</strong>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        marginTop: '8px',
                        overflow: 'auto'
                      }}>
{`const minScale = 0.6  // 不允许缩放到 60% 以下
const finalScale = Math.max(Math.min(scaleX, scaleY), minScale)`}
                      </pre>
                      <strong>效果：</strong>保持在可接受的清晰度范围内，小屏幕会出现滚动条<br />
                      <strong>适用：</strong>数据大屏、固定设备场景
                    </div>
                  </div>
                </div>

                <div className={styles.step}>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>方案2：使用 SVG 替代位图（推荐）</div>
                    <div className={styles.stepDesc}>
                      <strong>原理：</strong>SVG 是矢量图形，缩放不失真<br />
                      <strong>代码：</strong>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        marginTop: '8px',
                        overflow: 'auto'
                      }}>
{`// 图标、图表使用 SVG 而非 PNG/JPG
<svg>...</svg>  // 矢量图形，缩放不失真

// ECharts、AntV 等图表库默认使用 SVG 渲染`}
                      </pre>
                      <strong>效果：</strong>图标和图表始终清晰<br />
                      <strong>适用：</strong>所有使用图标和图表的场景
                    </div>
                  </div>
                </div>

                <div className={styles.step}>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>方案3：CSS 渲染优化（有限改善）</div>
                    <div className={styles.stepDesc}>
                      <strong>原理：</strong>启用硬件加速和抗锯齿优化<br />
                      <strong>代码：</strong>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        marginTop: '8px',
                        overflow: 'auto'
                      }}>
{`.dashboard-container {
  /* 开启硬件加速 */
  transform: scale(0.8) translateZ(0);
  will-change: transform;

  /* 抗锯齿优化 */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}`}
                      </pre>
                      <strong>效果：</strong>轻微改善，但无法根本解决<br />
                      <strong>适用：</strong>作为辅助优化手段
                    </div>
                  </div>
                </div>

                <div className={styles.step}>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>方案4：提高设计稿分辨率（治标不治本）</div>
                    <div className={styles.stepDesc}>
                      <strong>原理：</strong>设计稿使用 2 倍尺寸，缩放到 50% 时相当于原始尺寸<br />
                      <strong>代码：</strong>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        marginTop: '8px',
                        overflow: 'auto'
                      }}>
{`const designWidth = 4300   // 2150 * 2
const designHeight = 1626  // 813 * 2
// 最终 scale = 0.5 时，相当于原始尺寸显示`}
                      </pre>
                      <strong>效果：</strong>缩小到 50% 时清晰，但更小的比例仍会模糊<br />
                      <strong>缺点：</strong>开发时尺寸翻倍，不够直观；性能开销增加
                    </div>
                  </div>
                </div>

                <div className={styles.step}>
                  <div className={styles.stepContent}>
                    <div className={styles.stepTitle}>方案5：动态调整字体大小（破坏一致性）</div>
                    <div className={styles.stepDesc}>
                      <strong>原理：</strong>根据缩放比例反向调整字体大小，保持视觉清晰<br />
                      <strong>代码：</strong>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '12px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        marginTop: '8px',
                        overflow: 'auto'
                      }}>
{`// 根据缩放比例动态调整字体大小
const baseFontSize = 16
const adjustedFontSize = baseFontSize / scale
document.documentElement.style.fontSize = \`\${adjustedFontSize}px\``}
                      </pre>
                      <strong>效果：</strong>文字始终清晰<br />
                      <strong>缺点：</strong>破坏整体缩放的一致性，文字和其他元素比例失调
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12 }}>
                📈 实际影响评估
              </h4>
              <div style={{ overflowX: 'auto', marginTop: 12 }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '13px'
                }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-tertiary)' }}>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>场景</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>典型缩放比例</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>模糊程度</th>
                      <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>是否适合 scale 方案</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>数据大屏（固定设备）</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>0.9 ~ 1.1</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>几乎无影响</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>✅ 非常适合</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>PC 端（1080p）</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>0.7 ~ 0.9</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>轻微模糊</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⚠️ 可接受</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>平板（iPad）</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>0.4 ~ 0.6</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-red)' }}>明显模糊</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-red)' }}>❌ 不推荐</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>手机（移动端）</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>0.2 ~ 0.4</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-red)' }}>严重模糊</td>
                      <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-red)' }}>❌ 完全不适合</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{
              marginTop: 20,
              padding: '16px 20px',
              background: 'rgba(79, 195, 247, 0.1)',
              border: '1px solid rgba(79, 195, 247, 0.3)',
              borderRadius: '10px'
            }}>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: 8 }}>
                💡 结论
              </h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>
                缩放模糊是<strong>浏览器渲染机制的固有限制</strong>，无法完全消除。
                scale 方案最适合<strong>缩放比例接近 1</strong>（0.8 ~ 1.2）、<strong>固定设备</strong>、
                <strong>使用 SVG 图表</strong>的数据大屏场景。
                对于需要大幅缩小（scale &lt; 0.6）、文字密集型、移动端等场景，
                建议使用 rem、vw/vh 或响应式布局等其他方案。
              </p>
            </div>
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'scenarios' && (
        <div className={styles.principleSection}>
          <PrincipleCard title="最佳适用场景">
            <div className={styles.scenarioGrid}>
              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>📊</div>
                <h3 className={styles.scenarioTitle}>数据大屏 / 可视化看板</h3>
                <p className={styles.scenarioDesc}>
                  固定比例的数据可视化大屏，展厅、会议室、监控中心展示。
                  需要完美还原设计稿，1:1 开发无需换算，支持 ECharts、AntV 等图表库。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 固定比例</div>
                  <div className={styles.featureTag}>✓ 1:1 开发</div>
                  <div className={styles.featureTag}>✓ 图表库支持</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🎨</div>
                <h3 className={styles.scenarioTitle}>使用第三方组件库的项目</h3>
                <p className={styles.scenarioDesc}>
                  需要使用 Ant Design、Element UI、Material-UI 等第三方组件库的大屏项目。
                  scale 方案整体缩放，无需覆盖组件库样式，开发效率极高。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 组件库兼容</div>
                  <div className={styles.featureTag}>✓ 无需覆盖样式</div>
                  <div className={styles.featureTag}>✓ 开发效率高</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🖥️</div>
                <h3 className={styles.scenarioTitle}>会议演示 / 产品 Demo</h3>
                <p className={styles.scenarioDesc}>
                  会议演示、产品展示、营销活动页面等需要在不同屏幕上保持一致视觉效果的场景。
                  通过缩放确保在任何分辨率下都呈现相同的视觉比例。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 视觉一致</div>
                  <div className={styles.featureTag}>✓ 快速开发</div>
                  <div className={styles.featureTag}>✓ 多屏适配</div>
                </div>
              </div>

              <div className={styles.scenarioCard}>
                <div className={styles.scenarioIcon}>🏢</div>
                <h3 className={styles.scenarioTitle}>企业内部管理系统大屏</h3>
                <p className={styles.scenarioDesc}>
                  企业内部使用的管理系统大屏，如生产监控、物流追踪、销售看板等。
                  设备固定，分辨率可控，适合使用 scale 方案快速开发。
                </p>
                <div className={styles.scenarioFeatures}>
                  <div className={styles.featureTag}>✓ 设备固定</div>
                  <div className={styles.featureTag}>✓ 分辨率可控</div>
                  <div className={styles.featureTag}>✓ 维护简单</div>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="不适用场景">
            <div className={styles.notSuitableList}>
              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>移动端应用</h4>
                  <p className={styles.notSuitableDesc}>
                    移动端屏幕尺寸差异大（从小屏手机到平板），横竖屏切换频繁，宽高比变化剧烈。
                    scale 方案会导致极端宽高比下体验差（大量留白或内容被裁剪），且缩放后文字可能模糊。
                    <strong>建议使用：</strong>rem、vw/vh、Flexbox、Grid 等真正的响应式方案。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>内容型网站（博客/新闻/电商）</h4>
                  <p className={styles.notSuitableDesc}>
                    内容型网站需要自适应不同屏幕，内容长度不固定，需要滚动浏览。
                    scale 方案的固定尺寸布局会导致小屏幕下内容过小难以阅读，大屏幕下留白过多浪费空间。
                    <strong>建议使用：</strong>响应式布局（媒体查询 + Flexbox/Grid）。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>需要响应式布局的多端应用</h4>
                  <p className={styles.notSuitableDesc}>
                    需要在移动端、平板、PC 端呈现不同布局的应用（如移动端单列、PC 端多列）。
                    scale 方案是整体缩放，无法实现布局重排，所有设备看到的都是相同的布局（只是尺寸不同）。
                    <strong>建议使用：</strong>媒体查询 + 响应式布局。
                  </p>
                </div>
              </div>

              <div className={styles.notSuitableItem}>
                <div className={styles.notSuitableIcon}>❌</div>
                <div className={styles.notSuitableContent}>
                  <h4 className={styles.notSuitableTitle}>对文字清晰度要求极高的应用</h4>
                  <p className={styles.notSuitableDesc}>
                    阅读类、文档类、编辑器类应用对文字清晰度要求极高。
                    scale 缩放后（尤其是缩小时），文字和细线可能出现模糊、锯齿，影响阅读体验。
                    <strong>建议使用：</strong>固定 px 单位或响应式布局，让浏览器原生渲染文字。
                  </p>
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="方案选择建议">
            <div className={styles.suggestionBox}>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 scale 方案</div>
                <div className={styles.suggestionContent}>
                  <strong>场景：</strong>数据大屏 + 固定比例 + 使用组件库 + 1:1 还原设计稿 + 设备分辨率可控<br />
                  <strong>优势：</strong>开发效率最高，完美兼容第三方组件库，视觉效果一致
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 rem 方案</div>
                <div className={styles.suggestionContent}>
                  <strong>场景：</strong>原生开发 + 只需根据宽度缩放 + 需要 JS 动态控制 + 移动端 H5<br />
                  <strong>优势：</strong>文字清晰，支持根据宽度自适应，兼容性好
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 vw/vh 方案</div>
                <div className={styles.suggestionContent}>
                  <strong>场景：</strong>原生开发 + 全屏展示 + 需要纯 CSS 实现 + 简单布局<br />
                  <strong>优势：</strong>纯 CSS 实现，无需 JS，代码简洁
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择响应式布局</div>
                <div className={styles.suggestionContent}>
                  <strong>场景：</strong>移动端 + 内容型网站 + 需要不同屏幕不同布局 + 多端应用<br />
                  <strong>优势：</strong>真正的响应式，布局灵活，用户体验最佳
                </div>
              </div>
              <div className={styles.suggestionItem}>
                <div className={styles.suggestionLabel}>选择 Flexbox/Grid</div>
                <div className={styles.suggestionContent}>
                  <strong>场景：</strong>现代浏览器 + 需要灵活布局 + 内容长度不固定 + 自适应容器<br />
                  <strong>优势：</strong>布局能力强大，自适应性好，代码优雅
                </div>
              </div>
            </div>
          </PrincipleCard>

          <PrincipleCard title="技术对比">
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13px',
                marginTop: '12px'
              }}>
                <thead>
                  <tr style={{ background: 'var(--bg-tertiary)' }}>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>方案</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>开发效率</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>组件库支持</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>文字清晰度</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>响应式能力</th>
                    <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--border-subtle)' }}>适用场景</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}><strong>scale</strong></td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-red)' }}>⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>数据大屏</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}><strong>rem</strong></td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>移动端 H5</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}><strong>vw/vh</strong></td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>全屏应用</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}><strong>响应式</strong></td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-orange)' }}>⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--accent-green)' }}>⭐⭐⭐⭐⭐</td>
                    <td style={{ padding: '12px', borderBottom: '1px solid var(--border-subtle)' }}>多端应用</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </PrincipleCard>
        </div>
      )}

      {activeTab === 'analysis' && (
        <div>
          <ProsConsTable {...prosConsData} />
        </div>
      )}
    </div>
  )
}
