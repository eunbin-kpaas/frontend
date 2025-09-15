import { useState } from 'react'
import { useTravelBag } from '../../contexts/TravelBagContext'
import TravelBagModal from './TravelBagModal'

export default function TravelBagButton() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { getTotalCount } = useTravelBag()
  
  const totalCount = getTotalCount()

  return (
    <>
      {/* 플로팅 버튼 */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-point-basic text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-40"
      >
        {/* 여행가방 아이콘 */}
        <div className="relative">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z"/>
          </svg>
          
          {/* 카운트 배지 */}
          {totalCount > 0 && (
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {totalCount > 9 ? '9+' : totalCount}
            </div>
          )}
        </div>
      </button>

      {/* 모달 */}
      <TravelBagModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}
