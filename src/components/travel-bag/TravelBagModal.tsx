import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTravelBag } from '../../contexts/TravelBagContext'
import CalendarModal from '../trip-plan/CalendarModal'

interface TravelItem {
  id: string
  name: string
  category: string
  image: string
  location: string
  address?: string
  region: string
}

interface TravelBagModalProps {
  isOpen: boolean
  onClose: () => void
}

interface TravelItemCardProps {
  item: TravelItem
  onRemove: (id: string) => void
}

function TravelItemCard({ item, onRemove }: TravelItemCardProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded-lg"
        />
        <button
          onClick={() => onRemove(item.id)}
          className="absolute -top-1 -right-1 w-5 h-5 bg-gray-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-600 transition-colors"
        >
          ×
        </button>
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm text-gray-900 truncate">
          {item.name}
        </h4>
        <p className="text-xs text-gray-500 mt-1">{item.location}</p>
      </div>
    </div>
  )
}

export default function TravelBagModal({
  isOpen,
  onClose,
}: TravelBagModalProps) {
  const navigate = useNavigate()
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [tripDate, setTripDate] = useState({
    tripStartDate: new Date().toISOString().split('T')[0],
    tripEndDate: new Date(Date.now() + 86400000).toISOString().split('T')[0]
  })
  const { getItemsByRegion, removeItem, clearBag, getTotalCount } =
    useTravelBag()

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

  const itemsByRegion = getItemsByRegion()
  const regions = Object.keys(itemsByRegion)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 오버레이 */}
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />

      {/* 모달 */}
      <div className="relative bg-gray-50 rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[80vh] overflow-hidden">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">전체 선택</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg
              className="w-5 h-5 text-gray-500"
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
        </div>

        {/* 지역별 아이템 목록 */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {regions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">🎒</div>
              <p>여행바구니가 비어있습니다</p>
              <p className="text-sm mt-1">관심있는 장소를 담아보세요!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {regions.map((region) => (
                <div key={region}>
                  {/* 지역 헤더 */}
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    {region}
                  </h3>

                  {/* 해당 지역 아이템들 */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {itemsByRegion[region].map((item) => (
                      <TravelItemCard
                        key={item.id}
                        item={item}
                        onRemove={removeItem}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 하단 버튼 */}
        {getTotalCount() > 0 && (
          <div className="p-4 bg-white border-t border-gray-200">
            <button
              className="w-full bg-gray-400 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-500 transition-colors"
              onClick={() => {
                setIsCalendarOpen(true)
              }}
            >
              여행 계획 짜러가기
            </button>
          </div>
        )}
      </div>
      
      {/* 캠린더 모달 */}
      {isCalendarOpen && (
        <CalendarModal
          isOpen={isCalendarOpen}
          onClose={() => setIsCalendarOpen(false)}
          tripDate={tripDate}
          setTripDate={setTripDate}
          onConfirm={(selectedDates) => {
            setTripDate(selectedDates)
            setIsCalendarOpen(false)
            onClose()
            navigate('/trip-plan', { state: { tripDate: selectedDates } })
          }}
        />
      )}
    </div>
  )
}
