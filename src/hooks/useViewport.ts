import { useState, useEffect } from 'react'

interface ViewportInfo {
  width: number
  height: number
  deviceType: string
}

function getDeviceType(width: number): string {
  if (width < 576) return '手机'
  if (width < 768) return '手机横屏'
  if (width < 992) return '平板'
  if (width < 1200) return '小桌面'
  if (width < 1400) return '桌面'
  return '大屏'
}

export function useViewport(): ViewportInfo {
  const [viewport, setViewport] = useState<ViewportInfo>({
    width: window.innerWidth,
    height: window.innerHeight,
    deviceType: getDeviceType(window.innerWidth),
  })

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        deviceType: getDeviceType(window.innerWidth),
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return viewport
}
