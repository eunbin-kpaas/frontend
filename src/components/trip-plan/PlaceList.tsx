import { useRef, useEffect } from 'react'

interface SearchPlace {
  id: string
  name: string
  category: string
  image: string
  location: string
  address: string
  isInPlanList: boolean
}

interface PlaceListProps {
  places: SearchPlace[]
  onTogglePlace: (place: SearchPlace, index: number) => void
}

export default function PlaceList({ places, onTogglePlace }: PlaceListProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  // 무한 스크롤 구현 (추후 API 연동 시 사용)
  const handleScroll = () => {
    if (!scrollRef.current) return
    
    const { scrollTop, clientHeight, scrollHeight } = scrollRef.current
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      // TODO: 다음 페이지 데이터 로드
      console.log('Load more data...')
    }
  }

  useEffect(() => {
    const scrollElement = scrollRef.current
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll)
    }
    
    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])

  if (places.length === 0) {
    return (
      <div className="p-3">
        <div className="text-center py-8 text-gray-500 text-sm">
          검색 결과가 없습니다
        </div>
      </div>
    )
  }

  return (
    <div ref={scrollRef} className="h-full overflow-y-auto p-2">
      <div className="space-y-2">
        {places.map((place, index) => (
          <div
            key={place.id}
            className="bg-white border border-gray-200 rounded-lg p-2 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-2">
              {/* 장소 이미지 */}
              <div className="w-12 h-12 bg-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                {/* TODO: 이미지가 들어갈 자리 */}
                <span className="text-xs text-gray-500">IMG</span>
              </div>

              {/* 장소 정보 */}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 text-sm mb-1 truncate">
                  {place.name}
                </h4>
                <p className="text-xs text-gray-600 mb-1 truncate">
                  {place.location}
                </p>
                <span className="inline-block px-2 py-0.5 bg-gray-100 text-xs text-gray-600 rounded">
                  {place.category}
                </span>
              </div>

              {/* 추가/제거 버튼 */}
              <button
                onClick={() => onTogglePlace(place, index)}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  place.isInPlanList
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-point-basic text-white hover:bg-point-basic/80'
                }`}
              >
                {place.isInPlanList ? '제거' : '추가'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
