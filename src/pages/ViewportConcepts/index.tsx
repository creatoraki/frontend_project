import { useState, useEffect } from 'react'
import styles from './ViewportConcepts.module.css'

export default function ViewportConcepts() {
  const [activeTab, setActiveTab] = useState('overview')
  const [viewportInfo, setViewportInfo] = useState({
    screenWidth: 0,
    screenHeight: 0,
    windowWidth: 0,
    windowHeight: 0,
    dpr: 1,
    zoom: 100
  })

  useEffect(() => {
    const updateViewportInfo = () => {
      setViewportInfo({
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        dpr: window.devicePixelRatio,
        zoom: Math.round((window.outerWidth / window.innerWidth) * 100)
      })
    }

    updateViewportInfo()
    window.addEventListener('resize', updateViewportInfo)
    return () => window.removeEventListener('resize', updateViewportInfo)
  }, [])

  const tabs = [
    { id: 'overview', label: '概述' },
    { id: 'resolution', label: '屏幕分辨率' },
    { id: 'dpr', label: '显示缩放(DPR)' },
    { id: 'zoom', label: '浏览器缩放' },
    { id: 'comparison', label: '综合对比' }
  ]

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>视口概念详解</h1>
        <p className={styles.subtitle}>
          理解影响页面显示的关键技术因素
        </p>
      </div>

      <div className={styles.demoContainer}>
        {/* 实时视口信息 */}
        <div className={styles.liveInfo}>
          <h3 className={styles.liveTitle}>当前视口信息</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <div className={styles.infoLabel}>屏幕分辨率</div>
              <div className={styles.infoValue}>{viewportInfo.screenWidth} × {viewportInfo.screenHeight}</div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoLabel}>窗口尺寸</div>
              <div className={styles.infoValue}>{viewportInfo.windowWidth} × {viewportInfo.windowHeight}</div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoLabel}>设备像素比(DPR)</div>
              <div className={styles.infoValue}>{viewportInfo.dpr}x</div>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.infoLabel}>浏览器缩放</div>
              <div className={styles.infoValue}>~{viewportInfo.zoom}%</div>
            </div>
          </div>
        </div>

        {/* 标签页 */}
        <div className={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 内容区域 */}
        <div className={styles.content}>
          {activeTab === 'overview' && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>为什么用户看到的页面不一样？</h2>
              <p className={styles.text}>
                当我们开发网页时，经常会遇到这样的问题：同一个页面在不同用户的设备上显示效果不同。
                这是因为有多个技术因素在影响页面的最终呈现效果。
              </p>

              <div className={styles.factorList}>
                <div className={styles.factor}>
                  <div className={styles.factorIcon}>🖥️</div>
                  <div className={styles.factorContent}>
                    <h3 className={styles.factorTitle}>屏幕分辨率</h3>
                    <p className={styles.factorDesc}>
                      物理屏幕的像素数量。例如 1920×1080、2560×1440 等。
                      分辨率越高，屏幕能显示的内容越多，但单个元素看起来越小。
                    </p>
                  </div>
                </div>

                <div className={styles.factor}>
                  <div className={styles.factorIcon}>📐</div>
                  <div className={styles.factorContent}>
                    <h3 className={styles.factorTitle}>显示缩放(DPR)</h3>
                    <p className={styles.factorDesc}>
                      操作系统级别的显示缩放设置。Windows 中的"缩放与布局"，macOS 中的 Retina 显示。
                      DPR=2 表示用 4 个物理像素显示 1 个 CSS 像素，让内容更清晰。
                    </p>
                  </div>
                </div>

                <div className={styles.factor}>
                  <div className={styles.factorIcon}>🔍</div>
                  <div className={styles.factorContent}>
                    <h3 className={styles.factorTitle}>浏览器缩放</h3>
                    <p className={styles.factorDesc}>
                      用户在浏览器中主动调整的缩放级别（Ctrl +/-）。
                      缩放 150% 时，所有元素都会按比例放大 1.5 倍。
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.formula}>
                <h3 className={styles.formulaTitle}>最终显示效果的计算公式</h3>
                <div className={styles.formulaBox}>
                  <code>实际显示尺寸 = CSS 尺寸 × 浏览器缩放 × DPR</code>
                </div>
                <p className={styles.formulaNote}>
                  例如：一个 100px 的元素，在 DPR=2、浏览器缩放 150% 的情况下，
                  实际占用 100 × 1.5 × 2 = 300 个物理像素。
                </p>
              </div>
            </div>
          )}

          {activeTab === 'resolution' && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>屏幕分辨率</h2>

              <div className={styles.concept}>
                <h3 className={styles.conceptTitle}>什么是屏幕分辨率？</h3>
                <p className={styles.text}>
                  屏幕分辨率是指显示器能够显示的像素数量，通常用"宽×高"表示，如 1920×1080。
                  这是物理层面的概念，由显示器硬件决定。
                </p>
              </div>

              <div className={styles.resolutionDemo}>
                <h3 className={styles.conceptTitle}>常见分辨率对比</h3>
                <div className={styles.resolutionGrid}>
                  <div className={styles.resolutionCard}>
                    <div className={styles.resolutionName}>HD</div>
                    <div className={styles.resolutionValue}>1366 × 768</div>
                    <div className={styles.resolutionDevice}>笔记本电脑</div>
                    <div className={styles.resolutionBar} style={{ width: '50%' }}></div>
                  </div>
                  <div className={styles.resolutionCard}>
                    <div className={styles.resolutionName}>Full HD</div>
                    <div className={styles.resolutionValue}>1920 × 1080</div>
                    <div className={styles.resolutionDevice}>台式显示器</div>
                    <div className={styles.resolutionBar} style={{ width: '70%' }}></div>
                  </div>
                  <div className={styles.resolutionCard}>
                    <div className={styles.resolutionName}>2K</div>
                    <div className={styles.resolutionValue}>2560 × 1440</div>
                    <div className={styles.resolutionDevice}>高端显示器</div>
                    <div className={styles.resolutionBar} style={{ width: '85%' }}></div>
                  </div>
                  <div className={styles.resolutionCard}>
                    <div className={styles.resolutionName}>4K</div>
                    <div className={styles.resolutionValue}>3840 × 2160</div>
                    <div className={styles.resolutionDevice}>专业显示器</div>
                    <div className={styles.resolutionBar} style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>

              <div className={styles.impact}>
                <h3 className={styles.conceptTitle}>对页面显示的影响</h3>
                <ul className={styles.impactList}>
                  <li>分辨率越高，浏览器窗口可以显示更多内容</li>
                  <li>相同尺寸的元素在高分辨率屏幕上看起来更小</li>
                  <li>响应式设计需要考虑不同分辨率下的布局适配</li>
                  <li>媒体查询(@media)通常基于 CSS 像素而非物理像素</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'dpr' && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>显示缩放与设备像素比(DPR)</h2>

              <div className={styles.concept}>
                <h3 className={styles.conceptTitle}>什么是 DPR？</h3>
                <p className={styles.text}>
                  Device Pixel Ratio（设备像素比）是物理像素与 CSS 像素的比值。
                  它反映了操作系统的显示缩放设置。
                </p>
                <div className={styles.formulaBox}>
                  <code>DPR = 物理像素 / CSS 像素</code>
                </div>
              </div>

              <div className={styles.dprDemo}>
                <h3 className={styles.conceptTitle}>DPR 可视化对比</h3>
                <div className={styles.dprGrid}>
                  <div className={styles.dprCard}>
                    <div className={styles.dprLabel}>DPR = 1</div>
                    <div className={styles.dprVisual}>
                      <div className={styles.dprPixel} style={{ width: '40px', height: '40px' }}>
                        <span>1 CSS px</span>
                      </div>
                      <div className={styles.dprPhysical}>
                        <div className={styles.physicalPixel}></div>
                      </div>
                    </div>
                    <div className={styles.dprDesc}>1 个 CSS 像素 = 1 个物理像素</div>
                  </div>

                  <div className={styles.dprCard}>
                    <div className={styles.dprLabel}>DPR = 2</div>
                    <div className={styles.dprVisual}>
                      <div className={styles.dprPixel} style={{ width: '40px', height: '40px' }}>
                        <span>1 CSS px</span>
                      </div>
                      <div className={styles.dprPhysical}>
                        <div className={styles.physicalPixel}></div>
                        <div className={styles.physicalPixel}></div>
                        <div className={styles.physicalPixel}></div>
                        <div className={styles.physicalPixel}></div>
                      </div>
                    </div>
                    <div className={styles.dprDesc}>1 个 CSS 像素 = 4 个物理像素</div>
                  </div>

                  <div className={styles.dprCard}>
                    <div className={styles.dprLabel}>DPR = 3</div>
                    <div className={styles.dprVisual}>
                      <div className={styles.dprPixel} style={{ width: '40px', height: '40px' }}>
                        <span>1 CSS px</span>
                      </div>
                      <div className={styles.dprPhysical} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className={styles.physicalPixel}></div>
                        ))}
                      </div>
                    </div>
                    <div className={styles.dprDesc}>1 个 CSS 像素 = 9 个物理像素</div>
                  </div>
                </div>
              </div>

              <div className={styles.impact}>
                <h3 className={styles.conceptTitle}>对页面显示的影响</h3>
                <ul className={styles.impactList}>
                  <li>DPR 越高，显示越清晰细腻（如 Retina 屏幕）</li>
                  <li>CSS 像素保持不变，但占用更多物理像素</li>
                  <li>图片需要提供高分辨率版本（@2x, @3x）以适配高 DPR</li>
                  <li>Windows 系统中 125% 缩放对应 DPR=1.25，150% 对应 DPR=1.5</li>
                  <li>macOS Retina 显示器通常是 DPR=2</li>
                </ul>
              </div>

              <div className={styles.example}>
                <h3 className={styles.conceptTitle}>实际案例</h3>
                <div className={styles.exampleBox}>
                  <p><strong>场景：</strong>一台 1920×1080 的显示器</p>
                  <ul>
                    <li><strong>DPR=1 (100% 缩放)：</strong>浏览器窗口最大可以是 1920×1080 CSS 像素</li>
                    <li><strong>DPR=1.25 (125% 缩放)：</strong>浏览器窗口最大约 1536×864 CSS 像素</li>
                    <li><strong>DPR=1.5 (150% 缩放)：</strong>浏览器窗口最大约 1280×720 CSS 像素</li>
                  </ul>
                  <p className={styles.exampleNote}>
                    注意：虽然 CSS 像素变少了，但显示内容更大更清晰，适合高分辨率小屏幕。
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'zoom' && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>浏览器缩放</h2>

              <div className={styles.concept}>
                <h3 className={styles.conceptTitle}>什么是浏览器缩放？</h3>
                <p className={styles.text}>
                  浏览器缩放是用户在浏览器中主动调整的页面缩放级别，通常通过 Ctrl +/- 或菜单设置。
                  这是应用层面的缩放，独立于操作系统的显示设置。
                </p>
              </div>

              <div className={styles.zoomDemo}>
                <h3 className={styles.conceptTitle}>缩放效果演示</h3>
                <div className={styles.zoomGrid}>
                  <div className={styles.zoomCard}>
                    <div className={styles.zoomLevel}>50%</div>
                    <div className={styles.zoomPreview} style={{ transform: 'scale(0.5)' }}>
                      <div className={styles.zoomContent}>
                        <div className={styles.zoomBox}>元素</div>
                        <div className={styles.zoomText}>文字内容</div>
                      </div>
                    </div>
                    <div className={styles.zoomDesc}>所有内容缩小到一半</div>
                  </div>

                  <div className={styles.zoomCard}>
                    <div className={styles.zoomLevel}>100%</div>
                    <div className={styles.zoomPreview} style={{ transform: 'scale(1)' }}>
                      <div className={styles.zoomContent}>
                        <div className={styles.zoomBox}>元素</div>
                        <div className={styles.zoomText}>文字内容</div>
                      </div>
                    </div>
                    <div className={styles.zoomDesc}>默认大小</div>
                  </div>

                  <div className={styles.zoomCard}>
                    <div className={styles.zoomLevel}>150%</div>
                    <div className={styles.zoomPreview} style={{ transform: 'scale(1.5)' }}>
                      <div className={styles.zoomContent}>
                        <div className={styles.zoomBox}>元素</div>
                        <div className={styles.zoomText}>文字内容</div>
                      </div>
                    </div>
                    <div className={styles.zoomDesc}>所有内容放大 1.5 倍</div>
                  </div>

                  <div className={styles.zoomCard}>
                    <div className={styles.zoomLevel}>200%</div>
                    <div className={styles.zoomPreview} style={{ transform: 'scale(2)' }}>
                      <div className={styles.zoomContent}>
                        <div className={styles.zoomBox}>元素</div>
                        <div className={styles.zoomText}>文字内容</div>
                      </div>
                    </div>
                    <div className={styles.zoomDesc}>所有内容放大 2 倍</div>
                  </div>
                </div>
              </div>

              <div className={styles.impact}>
                <h3 className={styles.conceptTitle}>对页面显示的影响</h3>
                <ul className={styles.impactList}>
                  <li>缩放会同时影响所有 CSS 尺寸（px、rem、em、%等）</li>
                  <li>缩放 150% 时，100px 的元素会占用 150px 的视口空间</li>
                  <li>viewport 的宽度会相应变化（缩放 150% 时，1920px 宽的窗口只有 1280px 的 CSS 像素）</li>
                  <li>媒体查询会基于缩放后的 CSS 像素触发</li>
                  <li>用户可以随时调整，开发者无法禁用（也不应该禁用）</li>
                </ul>
              </div>

              <div className={styles.comparison}>
                <h3 className={styles.conceptTitle}>浏览器缩放 vs 显示缩放(DPR)</h3>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th>特性</th>
                      <th>浏览器缩放</th>
                      <th>显示缩放(DPR)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>设置位置</td>
                      <td>浏览器内（Ctrl +/-）</td>
                      <td>操作系统设置</td>
                    </tr>
                    <tr>
                      <td>影响范围</td>
                      <td>仅当前浏览器标签页</td>
                      <td>整个系统所有应用</td>
                    </tr>
                    <tr>
                      <td>CSS 像素</td>
                      <td>改变 viewport 的 CSS 像素数</td>
                      <td>不改变 CSS 像素数</td>
                    </tr>
                    <tr>
                      <td>清晰度</td>
                      <td>可能出现模糊</td>
                      <td>保持清晰（使用更多物理像素）</td>
                    </tr>
                    <tr>
                      <td>用户控制</td>
                      <td>随时可调整</td>
                      <td>较少调整</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'comparison' && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>综合对比与实战建议</h2>

              <div className={styles.scenario}>
                <h3 className={styles.conceptTitle}>实际场景分析</h3>
                <div className={styles.scenarioGrid}>
                  <div className={styles.scenarioCard}>
                    <h4 className={styles.scenarioTitle}>场景 1：普通办公电脑</h4>
                    <ul className={styles.scenarioList}>
                      <li>屏幕分辨率：1920×1080</li>
                      <li>显示缩放：100% (DPR=1)</li>
                      <li>浏览器缩放：100%</li>
                      <li><strong>结果：</strong>浏览器窗口最大 1920×1080 CSS 像素</li>
                    </ul>
                  </div>

                  <div className={styles.scenarioCard}>
                    <h4 className={styles.scenarioTitle}>场景 2：高分辨率笔记本</h4>
                    <ul className={styles.scenarioList}>
                      <li>屏幕分辨率：2560×1440</li>
                      <li>显示缩放：150% (DPR=1.5)</li>
                      <li>浏览器缩放：100%</li>
                      <li><strong>结果：</strong>浏览器窗口最大约 1707×960 CSS 像素</li>
                    </ul>
                  </div>

                  <div className={styles.scenarioCard}>
                    <h4 className={styles.scenarioTitle}>场景 3：MacBook Pro Retina</h4>
                    <ul className={styles.scenarioList}>
                      <li>屏幕分辨率：2880×1800</li>
                      <li>显示缩放：200% (DPR=2)</li>
                      <li>浏览器缩放：100%</li>
                      <li><strong>结果：</strong>浏览器窗口最大 1440×900 CSS 像素</li>
                    </ul>
                  </div>

                  <div className={styles.scenarioCard}>
                    <h4 className={styles.scenarioTitle}>场景 4：视力不佳的用户</h4>
                    <ul className={styles.scenarioList}>
                      <li>屏幕分辨率：1920×1080</li>
                      <li>显示缩放：125% (DPR=1.25)</li>
                      <li>浏览器缩放：150%</li>
                      <li><strong>结果：</strong>浏览器窗口约 1024×576 CSS 像素</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className={styles.bestPractices}>
                <h3 className={styles.conceptTitle}>开发最佳实践</h3>
                <div className={styles.practiceList}>
                  <div className={styles.practice}>
                    <div className={styles.practiceNumber}>1</div>
                    <div className={styles.practiceContent}>
                      <h4 className={styles.practiceTitle}>使用响应式设计</h4>
                      <p className={styles.practiceDesc}>
                        使用媒体查询、弹性布局(Flexbox/Grid)、相对单位(rem/em/%)等技术，
                        让页面能够适应不同的 viewport 尺寸。
                      </p>
                    </div>
                  </div>

                  <div className={styles.practice}>
                    <div className={styles.practiceNumber}>2</div>
                    <div className={styles.practiceContent}>
                      <h4 className={styles.practiceTitle}>提供高分辨率图片</h4>
                      <p className={styles.practiceDesc}>
                        使用 srcset 和 sizes 属性，或提供 @2x、@3x 版本的图片，
                        确保在高 DPR 设备上显示清晰。
                      </p>
                    </div>
                  </div>

                  <div className={styles.practice}>
                    <div className={styles.practiceNumber}>3</div>
                    <div className={styles.practiceContent}>
                      <h4 className={styles.practiceTitle}>测试多种场景</h4>
                      <p className={styles.practiceDesc}>
                        在不同分辨率、DPR、浏览器缩放级别下测试页面，
                        使用浏览器开发者工具模拟不同设备。
                      </p>
                    </div>
                  </div>

                  <div className={styles.practice}>
                    <div className={styles.practiceNumber}>4</div>
                    <div className={styles.practiceContent}>
                      <h4 className={styles.practiceTitle}>避免固定尺寸</h4>
                      <p className={styles.practiceDesc}>
                        尽量避免使用固定的 px 值，特别是对于容器宽度。
                        使用百分比、vw、或 max-width 让布局更灵活。
                      </p>
                    </div>
                  </div>

                  <div className={styles.practice}>
                    <div className={styles.practiceNumber}>5</div>
                    <div className={styles.practiceContent}>
                      <h4 className={styles.practiceTitle}>考虑可访问性</h4>
                      <p className={styles.practiceDesc}>
                        确保页面在浏览器缩放 200% 时仍然可用，
                        这是 WCAG 无障碍标准的要求。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.summary}>
                <h3 className={styles.conceptTitle}>总结</h3>
                <div className={styles.summaryBox}>
                  <p className={styles.summaryText}>
                    用户看到的页面效果是<strong>屏幕分辨率</strong>、<strong>显示缩放(DPR)</strong>、
                    <strong>浏览器缩放</strong>三个因素共同作用的结果。
                  </p>
                  <p className={styles.summaryText}>
                    作为开发者，我们无法控制用户的设备和设置，但可以通过响应式设计、
                    弹性布局、相对单位等技术，让页面在各种环境下都能良好显示。
                  </p>
                  <p className={styles.summaryText}>
                    理解这些概念不仅能帮助我们更好地开发网页，
                    也能在遇到"为什么我这里显示正常，用户那里却有问题"时快速定位原因。
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
