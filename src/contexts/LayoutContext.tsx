import { createContext, useContext, useState, ReactNode } from 'react'

interface LayoutContextType {
  isUIHidden: boolean
  toggleUI: () => void
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [isUIHidden, setIsUIHidden] = useState(false)

  const toggleUI = () => {
    setIsUIHidden(prev => !prev)
  }

  return (
    <LayoutContext.Provider value={{ isUIHidden, toggleUI }}>
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const context = useContext(LayoutContext)
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }
  return context
}
