import { useEffect } from 'react'
import { useTravelBag } from '../../contexts/TravelBagContext'

interface PlaceDetailModalProps {
  isOpen: boolean
  onClose: () => void
  place: {
    id: string
    name: string
    category: string
    image: string
    location: string
    address?: string
    phone?: string
    description?: string
    rating?: number
  }
  region?: string // 지역명 추가
  type?: 'attraction' | 'localspot' | 'place' // 모달 타입
}

export default function PlaceDetailModal({
  isOpen,
  onClose,
  place,
  region = '제주',
  type = 'place',
}: PlaceDetailModalProps) {
  const { addItem } = useTravelBag()

  const handleAddToBag = () => {
    addItem({
      id: place.id,
      name: place.name,
      category: place.category,
      image: place.image,
      location: place.location,
      address: place.address,
      region: region,
    })
    onClose()
  }

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 오버레이 */}
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />

      {/* 모달 */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-sm w-full mx-4 overflow-hidden">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all"
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* 헤더 정보 */}
        <div className="p-4 text-left">
          <h2 className="text-xl font-bold text-gray-900 mb-1">{place.name}</h2>
          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full mb-2">
            {place.category}
          </span>

          {/* 로컬 스팟인 경우 별점 표시 */}
          {type === 'localspot' && place.rating && (
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-4 h-4 ${
                      star <= place.rating!
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  {place.rating}
                </span>
              </div>
            </div>
          )}

          <p className="text-xs text-gray-600 mb-1">
            {place.address || place.location}
          </p>
          {place.phone && (
            <p className="text-xs text-gray-600">전화: {place.phone}</p>
          )}

          {/* 로컬 스팟인 경우 설명 추가 */}
          {type === 'localspot' && place.description && (
            <p className="text-sm text-gray-800 mt-2 leading-relaxed">
              "{place.description}"
            </p>
          )}
          {/* 상세정보 보러가기 텍스트 */}
          <div className="text-gray-400 text-sm underline py-1 cursor-pointer">
            장소 상세정보 보러가기 &gt;
          </div>
        </div>

        {/* 이미지 */}
        <div className="flex justify-center">
          <img
            src={place.image}
            alt={place.name}
            className="w-[90%] h-64 object-cover rounded-md"
          />
        </div>

        {/* 하단 버튼 */}
        <div className="p-4">
          <button
            onClick={handleAddToBag}
            className="w-full bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            여행 일정에 담기
          </button>
        </div>
      </div>
    </div>
  )
}
