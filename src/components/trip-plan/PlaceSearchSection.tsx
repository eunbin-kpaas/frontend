import { useState } from 'react'
import PlaceList from './PlaceList'

interface UserPlace {
  id: string
  daySequence: number
  locationSequence: number
  name: string
  category: string
  image: string
  location: string
  address: string
  region: string
}

interface SearchPlace {
  id: string
  name: string
  category: string
  image: string
  location: string
  address: string
  isInPlanList: boolean
}

interface TravelItem {
  id: string
  name: string
  category: string
  image: string
  location: string
  address?: string
  region: string
}

interface PlaceSearchSectionProps {
  itemsByRegion: Record<string, TravelItem[]>
  dateList: Date[]
  currentDateIndex: number
  searchPlaces: SearchPlace[]
  planPlaces: UserPlace[]
  setCurrentDateIndex: (index: number) => void
  setSearchPlaces: (places: SearchPlace[] | ((prev: SearchPlace[]) => SearchPlace[])) => void
  handleTogglePlace: (place: SearchPlace, index: number) => void
}

export default function PlaceSearchSection({
  itemsByRegion,
  dateList,
  currentDateIndex,
  searchPlaces,
  planPlaces,
  setCurrentDateIndex,
  setSearchPlaces,
  handleTogglePlace
}: PlaceSearchSectionProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isShowingBasketPlaces, setIsShowingBasketPlaces] = useState(false)

  // 일차 선택 옵션
  const dayOptions = dateList.map((_, index) => `${index + 1}일차에 추가`)

  // 검색 기능
  const handleSearch = () => {
    if (!searchQuery.trim()) return

    // 임시 검색 결과 (실제로는 API 호출)
    const mockSearchResults: SearchPlace[] = [
      {
        id: 'search-1',
        name: searchQuery + ' 관련 장소 1',
        category: '관광지',
        image: '',
        location: '제주시 중앙로',
        address: '제주특별자치도 제주시 중앙로 123',
        isInPlanList: false
      },
      {
        id: 'search-2',
        name: searchQuery + ' 관련 장소 2',
        category: '맛집',
        image: '',
        location: '제주시 서귀포',
        address: '제주특별자치도 서귀포시 중앙로 456',
        isInPlanList: false
      }
    ]

    setSearchPlaces(mockSearchResults)
    setIsShowingBasketPlaces(false)
  }

  // 여행바구니 장소 표시
  const showBasketPlaces = () => {
    const basketPlaces: SearchPlace[] = []
    
    Object.entries(itemsByRegion).forEach(([region, items]) => {
      items.forEach(item => {
        const isInPlan = planPlaces.some(p => p.id === item.id)
        basketPlaces.push({
          id: item.id,
          name: item.name,
          category: item.category,
          image: item.image,
          location: item.location,
          address: item.address || item.location,
          isInPlanList: isInPlan
        })
      })
    })

    setSearchPlaces(basketPlaces)
    setIsShowingBasketPlaces(true)
  }

  return (
    <div className="w-80 h-full border-r border-gray-200 bg-white flex flex-col">
      {/* 일차 선택 드롭다운 */}
      <div className="p-2 border-b border-gray-200 flex-shrink-0">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full bg-point-basic text-white px-3 py-2 rounded-md flex items-center justify-between font-medium text-sm"
          >
            <span>{currentDateIndex}일차에 추가</span>
            <svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* 드롭다운 메뉴 */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-40 overflow-y-auto">
              {dayOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentDateIndex(index + 1)
                    setIsDropdownOpen(false)
                  }}
                  className={`w-full px-3 py-2 text-left hover:bg-gray-50 transition-colors ${
                    currentDateIndex === index + 1 ? 'bg-point-basic text-white' : 'text-gray-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 검색바 */}
      <div className="p-2 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="장소를 입력해주세요."
            className="flex-1 outline-none text-sm"
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch} className="text-gray-400 hover:text-gray-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* 담은 장소 보기 버튼 */}
      <div className="px-2 pb-2 flex-shrink-0">
        <button
          onClick={showBasketPlaces}
          className="w-full bg-gray-700 text-white py-2 rounded text-sm hover:bg-gray-800 transition-colors"
        >
          {isShowingBasketPlaces ? '전체 장소 보기' : '내가 담은 장소 보기'}
        </button>
      </div>

      {/* 장소 목록 */}
      <div className="flex-1 overflow-hidden">
        <PlaceList
          places={searchPlaces}
          onTogglePlace={handleTogglePlace}
        />
      </div>
    </div>
  )
}
