import { useState } from 'react'

interface TripDate {
  tripStartDate: string
  tripEndDate: string
}

interface CalendarModalProps {
  isOpen: boolean
  onClose: () => void
  tripDate: TripDate
  setTripDate: (date: TripDate) => void
  onConfirm?: (date: TripDate) => void
}

export default function CalendarModal({ isOpen, onClose, tripDate, setTripDate, onConfirm }: CalendarModalProps) {
  const [startDate, setStartDate] = useState(tripDate.tripStartDate)
  const [endDate, setEndDate] = useState(tripDate.tripEndDate)

  if (!isOpen) return null

  const handleSave = () => {
    if (startDate && endDate && new Date(startDate) <= new Date(endDate)) {
      const newTripDate = {
        tripStartDate: startDate,
        tripEndDate: endDate
      }
      
      if (onConfirm) {
        onConfirm(newTripDate)
      } else {
        setTripDate(newTripDate)
        onClose()
      }
    } else {
      alert('올바른 날짜를 선택해주세요.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
        <h2 className="text-xl font-bold mb-4">여행 날짜 선택</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              출발 날짜
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-point-basic focus:border-point-basic"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              도착 날짜
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-point-basic focus:border-point-basic"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2 px-4 bg-point-basic text-white rounded-md hover:bg-point-basic/80 transition-colors"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  )
}
