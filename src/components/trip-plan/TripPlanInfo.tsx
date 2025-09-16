import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import CalendarModal from './CalendarModal'
import TripPlanBox from './TripPlanBox'

interface TripDate {
  tripStartDate: string
  tripEndDate: string
}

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

interface TripPlanInfoProps {
  planName: string
  numberOfPeople: number
  tripDate: TripDate
  planPlaces: UserPlace[]
  dateList: Date[]
  handlePlanName: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleNumberOfPeople: (type: 'increase' | 'decrease') => void
  handleDeletePlace: (place: UserPlace) => void
  setTripDate: (date: TripDate) => void
}

export default function TripPlanInfo({
  planName,
  numberOfPeople,
  tripDate,
  planPlaces,
  dateList,
  handlePlanName,
  handleNumberOfPeople,
  handleDeletePlace,
  setTripDate,
}: TripPlanInfoProps) {
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const nameRef = useRef<HTMLDivElement>(null)

  // 날짜 포맷팅
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const days = ['일', '월', '화', '수', '목', '금', '토']
    const month = date.getMonth() + 1
    const day = date.getDate()
    const dayOfWeek = days[date.getDay()]
    return `${month}/${day}(${dayOfWeek})`
  }

  // 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isEditing &&
        nameRef.current &&
        !nameRef.current.contains(e.target as Node)
      ) {
        setIsEditing(false)
      }
    }

    if (isEditing) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isEditing])

  // 엔터키로 편집 완료
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setIsEditing(false)
    }
  }

  // 계획 생성
  const handleCreatePlan = () => {
    if (planPlaces.length === 0 || !planName.trim()) {
      alert('계획 이름과 장소를 추가해주세요!')
      return
    }

    // 실제로는 여기서 API 호출해서 DB에 저장
    console.log('계획 생성 데이터:', {
      name: planName,
      startDate: tripDate.tripStartDate,
      endDate: tripDate.tripEndDate,
      peopleCount: numberOfPeople,
      region: planPlaces[0]?.region || '미정',
      places: planPlaces
    })

    alert('여행 계획이 생성되었습니다! (실제로는 DB에 저장됩니다)')
    navigate('/my-plans')
  }

  return (
    <div className="w-96 h-full border-r border-gray-200 bg-white flex flex-col">
      {/* 헤더 정보 */}
      <div className="p-3 border-b border-gray-200 flex-shrink-0">
        {/* 계획 이름 */}
        <div ref={nameRef} className="mb-2">
          {isEditing ? (
            <input
              type="text"
              value={planName}
              onChange={handlePlanName}
              onKeyDown={handleKeyDown}
              placeholder="여행 계획 이름을 입력하세요"
              className="text-lg font-bold w-full outline-none border-b border-point-basic"
              autoFocus
            />
          ) : (
            <h1
              className="text-lg font-bold cursor-pointer hover:text-point-basic transition-colors"
              onClick={() => setIsEditing(true)}
            >
              {planName || '여행 계획 이름을 입력하세요'}
            </h1>
          )}
        </div>

        {/* 여행 날짜 */}
        <div
          className="text-sm text-gray-600 mb-2 cursor-pointer hover:text-point-basic transition-colors"
          onClick={() => setIsCalendarOpen(true)}
        >
          {formatDate(tripDate.tripStartDate)} -{' '}
          {formatDate(tripDate.tripEndDate)}
        </div>

        {/* 인원수 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">
            인원수: {numberOfPeople}명
          </span>
          <button
            onClick={() => handleNumberOfPeople('decrease')}
            disabled={numberOfPeople <= 1}
            className="w-6 h-6 bg-point-basic text-white rounded text-sm font-bold hover:bg-point-basic/80 transition-colors disabled:bg-gray-300 flex items-center justify-center"
          >
            -
          </button>
          <button
            onClick={() => handleNumberOfPeople('increase')}
            className="w-6 h-6 bg-point-basic text-white rounded text-sm font-bold hover:bg-point-basic/80 transition-colors flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>

      {/* 여행 계획 목록 */}
      <div className="flex-1 overflow-hidden">
        <TripPlanBox
          planPlaces={planPlaces}
          dateList={dateList}
          handleDeletePlace={handleDeletePlace}
        />
      </div>

      {/* 계획 생성 버튼 */}
      <div className="p-3 border-t border-gray-200 flex-shrink-0 bg-gradient-to-r from-point-basic to-point-basic/80">
        <button
          onClick={handleCreatePlan}
          disabled={planPlaces.length === 0}
          className={`w-full py-3 rounded-lg font-bold transition-all duration-200 transform ${
            planPlaces.length > 0
              ? 'bg-white text-point-basic hover:scale-105 hover:shadow-lg border-2 border-point-basic'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          ✈️ 일정 생성하기
        </button>
      </div>

      {/* 캘린더 모달 */}
      {isCalendarOpen && (
        <CalendarModal
          isOpen={isCalendarOpen}
          onClose={() => setIsCalendarOpen(false)}
          tripDate={tripDate}
          setTripDate={setTripDate}
        />
      )}
    </div>
  )
}
