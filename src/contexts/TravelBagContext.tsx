import { createContext, useContext, useState, ReactNode } from 'react'

export interface TravelItem {
  id: string
  name: string
  category: string
  image: string
  location: string
  address?: string
  region: string // 지역명 (제주, 강원 등)
}

interface TravelBagContextType {
  items: TravelItem[]
  addItem: (item: TravelItem) => void
  removeItem: (id: string) => void
  clearBag: () => void
  getItemsByRegion: () => Record<string, TravelItem[]>
  getTotalCount: () => number
}

const TravelBagContext = createContext<TravelBagContextType | undefined>(undefined)

export function TravelBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<TravelItem[]>([])

  const addItem = (item: TravelItem) => {
    setItems(prev => {
      // 이미 추가된 아이템인지 확인
      if (prev.some(existingItem => existingItem.id === item.id)) {
        return prev
      }
      return [...prev, item]
    })
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const clearBag = () => {
    setItems([])
  }

  const getItemsByRegion = () => {
    return items.reduce((acc, item) => {
      if (!acc[item.region]) {
        acc[item.region] = []
      }
      acc[item.region].push(item)
      return acc
    }, {} as Record<string, TravelItem[]>)
  }

  const getTotalCount = () => items.length

  return (
    <TravelBagContext.Provider value={{
      items,
      addItem,
      removeItem,
      clearBag,
      getItemsByRegion,
      getTotalCount
    }}>
      {children}
    </TravelBagContext.Provider>
  )
}

export function useTravelBag() {
  const context = useContext(TravelBagContext)
  if (context === undefined) {
    throw new Error('useTravelBag must be used within a TravelBagProvider')
  }
  return context
}
