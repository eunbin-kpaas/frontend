import { useState, useEffect } from 'react'
import PlaceDetailModal from './PlaceDetailModal'

interface Place {
  id: string
  name: string
  category: string
  image: string
  location: string
}

interface PlaceCardProps {
  place: Place
  onClick?: () => void
}

function PlaceCard({ place, onClick }: PlaceCardProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <img
        src={place.image}
        alt={place.name}
        className="w-full h-32 object-cover"
      />
      <div className="p-3">
        <h3 className="font-semibold text-sm text-gray-900 mb-1">
          {place.name}
        </h3>
        <p className="text-xs text-gray-500">{place.location}</p>
      </div>
    </div>
  )
}

interface PlaceSearchProps {
  regionId: string
}

export default function PlaceSearch({ regionId }: PlaceSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('전체')
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)

  const openModal = (place: Place) => {
    setSelectedPlace(place)
    setModalOpen(true)
  }

  // 임시 데이터 (나중에 DB에서 가져올 예정)
  const places: Place[] = [
    {
      id: '1',
      name: '비즈니스 호텔',
      category: '숙박',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 중앙로',
    },
    {
      id: '2',
      name: '해물칼국수',
      category: '맛집',
      image:
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 서귀포',
    },
    {
      id: '3',
      name: '리조트 호텔',
      category: '숙박',
      image:
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 애월읍',
    },
    {
      id: '4',
      name: '흑돼지 구이',
      category: '맛집',
      image:
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 성산읍',
    },
    {
      id: '5',
      name: '펜션',
      category: '숙박',
      image:
        'https://images.unsplash.com/photo-1639729250466-5932e246e88c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 한림읍',
    },
    {
      id: '6',
      name: '회센터',
      category: '맛집',
      image:
        'https://images.unsplash.com/photo-1574263867128-25c3c67c4db6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 표선면',
    },
    {
      id: '7',
      name: '성산일출봉',
      category: '관광 명소',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 성산읍',
    },
    {
      id: '8',
      name: '한라산',
      category: '관광 명소',
      image:
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 한림읍',
    },
    {
      id: '9',
      name: '만장굴',
      category: '관광 명소',
      image:
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      location: '제주시 구좌읍',
    },
  ]

  // debounce: 500ms 후에 검색 업데이트
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // 검색 필터링
  const filteredPlaces = places.filter((place) => {
    const query = debouncedQuery.toLowerCase().trim()

    // 카테고리 필터링
    if (selectedCategory !== '전체' && place.category !== selectedCategory) {
      return false
    }

    // 검색어 필터링
    if (!query) return true
    return (
      place.name.toLowerCase().includes(query) ||
      place.location.toLowerCase().includes(query)
    )
  })

  return (
    <section>
      <h2 className="text-2xl font-bold text-center mb-8">
        장소를 검색해보세요!
      </h2>

      {/* 검색바 */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="장소를 검색해보세요..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-point-basic focus:border-point-basic"
          />
        </div>
      </div>

      {/* 필터 태그들 */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap">
        <button
          onClick={() => setSelectedCategory('전체')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === '전체'
              ? 'bg-point-basic text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          전체
        </button>
        <button 
          onClick={() => setSelectedCategory('관광 명소')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === '관광 명소'
              ? 'bg-point-basic text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          관광 명소
        </button>
        <button 
          onClick={() => setSelectedCategory('맛집')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === '맛집'
              ? 'bg-point-basic text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          맛집
        </button>
        <button 
          onClick={() => setSelectedCategory('숙박')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === '숙박'
              ? 'bg-point-basic text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          숙박
        </button>
      </div>

      {/* 장소 카드들 */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filteredPlaces.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            onClick={() => openModal(place)}
          />
        ))}
      </div>

      {/* 검색 결과가 없을 때 */}
      {filteredPlaces.length === 0 && debouncedQuery && (
        <div className="text-center text-gray-500 mt-8">
          '{debouncedQuery}'에 해당하는 장소를 찾을 수 없습니다.
        </div>
      )}

      {/* 모달 */}
      {selectedPlace && (
        <PlaceDetailModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          place={{
            id: selectedPlace.id,
            name: selectedPlace.name,
            category: selectedPlace.category,
            image: selectedPlace.image,
            location: selectedPlace.location,
            address: `제주특별자치도 ${selectedPlace.location}`,
            phone: '064-000-0000',
          }}
          region="제주"
          type="place"
        />
      )}
    </section>
  )
}
