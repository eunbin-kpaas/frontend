import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTravelBag } from '../../contexts/TravelBagContext'
import TripPlanInfo from '../../components/trip-plan/TripPlanInfo'
import PlaceSearchSection from '../../components/trip-plan/PlaceSearchSection'
import MapSection from '../../components/trip-plan/MapSection'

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

interface SearchPlace {
  id: string
  name: string
  category: string
  image: string
  location: string
  address: string
  isInPlanList: boolean
}

export default function TripPlanPage() {
  const location = useLocation()
  const dragRef = useRef<HTMLDivElement>(null)
  const [panelHeight, setPanelHeight] = useState(60) // 초기 하단 패널 높이 (%)
  const [isDragging, setIsDragging] = useState(false)
  
  // 여행바구니에서 가져온 장소들
  const { getItemsByRegion } = useTravelBag()
  const itemsByRegion = getItemsByRegion()

  // 캠린더에서 전달된 날짜 또는 기본값
  const initialTripDate = location.state?.tripDate || {
    tripStartDate: new Date().toISOString().split('T')[0],
    tripEndDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]
  }

  // 계획 기본 정보
  const [planName, setPlanName] = useState('')
  const [numberOfPeople, setNumberOfPeople] = useState(1)
  const [tripDate, setTripDate] = useState<TripDate>(initialTripDate)

  // 현재 선택된 일차
  const [currentDateIndex, setCurrentDateIndex] = useState(1)

  // 계획에 추가된 장소들
  const [planPlaces, setPlanPlaces] = useState<UserPlace[]>([])

  // 검색된 장소들
  const [searchPlaces, setSearchPlaces] = useState<SearchPlace[]>([])

  // 날짜 범위 생성
  const getDateRange = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    const dateArray = []
    const currentDate = new Date(start)

    while (currentDate <= end) {
      dateArray.push(new Date(currentDate))
      currentDate.setDate(currentDate.getDate() + 1)
    }

    return dateArray
  }

  const dateList = getDateRange(tripDate.tripStartDate, tripDate.tripEndDate)

  // 계획 이름 변경
  const handlePlanName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlanName(e.target.value)
  }

  // 인원수 변경
  const handleNumberOfPeople = (type: 'increase' | 'decrease') => {
    if (type === 'decrease' && numberOfPeople > 1) {
      setNumberOfPeople(numberOfPeople - 1)
    } else if (type === 'increase') {
      setNumberOfPeople(numberOfPeople + 1)
    }
  }

  // 장소 삭제
  const handleDeletePlace = (placeToDelete: UserPlace) => {
    setPlanPlaces((prevPlaces) => {
      const { daySequence } = placeToDelete

      // 요소 삭제
      const filteredPlaces = prevPlaces.filter(
        (place) =>
          !(
            place.daySequence === placeToDelete.daySequence &&
            place.locationSequence === placeToDelete.locationSequence
          )
      )

      // 해당 daySequence의 locationSequence 재정렬
      const updatedPlaces = filteredPlaces
        .filter((place) => place.daySequence === daySequence)
        .map((place, index) => ({
          ...place,
          locationSequence: index + 1,
        }))

      // 나머지 요소들과 합치기
      const otherPlaces = filteredPlaces.filter(
        (place) => place.daySequence !== daySequence
      )
      const combinedPlaces = [...otherPlaces, ...updatedPlaces]

      return combinedPlaces.sort((a, b) => {
        if (a.daySequence === b.daySequence) {
          return a.locationSequence - b.locationSequence
        }
        return a.daySequence - b.daySequence
      })
    })

    // 검색 목록에서도 상태 업데이트
    setSearchPlaces((prev) =>
      prev.map((place) =>
        place.name === placeToDelete.name &&
        place.address === placeToDelete.address
          ? { ...place, isInPlanList: false }
          : place
      )
    )
  }

  // 장소 추가/제거
  const handleTogglePlace = (place: SearchPlace, index: number) => {
    setSearchPlaces((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, isInPlanList: !item.isInPlanList } : item
      )
    )

    if (place.isInPlanList) {
      // 계획에서 제거
      const placeToDelete = planPlaces.find(
        (p) => p.name === place.name && p.address === place.address
      )
      if (placeToDelete) {
        handleDeletePlace(placeToDelete)
      }
    } else {
      // 계획에 추가
      const currentDayPlaces = planPlaces.filter(
        (p) => p.daySequence === currentDateIndex
      )
      const newPlace: UserPlace = {
        id: place.id,
        daySequence: currentDateIndex,
        locationSequence: currentDayPlaces.length + 1,
        name: place.name,
        category: place.category,
        image: place.image,
        location: place.location,
        address: place.address,
        region: '제주', // 기본값
      }

      setPlanPlaces((prev) =>
        [...prev, newPlace].sort((a, b) => {
          if (a.daySequence === b.daySequence) {
            return a.locationSequence - b.locationSequence
          }
          return a.daySequence - b.daySequence
        })
      )
    }
  }

  // 드래그 이벤트 핸들러
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    e.preventDefault()
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    
    const windowHeight = window.innerHeight
    const mouseY = e.clientY
    const newPanelHeight = Math.max(30, Math.min(80, ((windowHeight - mouseY) / windowHeight) * 100))
    setPanelHeight(newPanelHeight)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative">
      {/* 상단 - 지도 */}
      <div 
        className="w-full bg-gray-100" 
        style={{ height: `${100 - panelHeight}vh` }}
      >
        <MapSection planPlaces={planPlaces} />
      </div>
      
      {/* 드래그 핸들 */}
      <div 
        ref={dragRef}
        className={`w-full h-2 bg-gray-300 cursor-ns-resize flex items-center justify-center border-t border-b border-gray-400 ${
          isDragging ? 'bg-point-basic' : 'hover:bg-gray-400'
        } transition-colors`}
        onMouseDown={handleMouseDown}
      >
        <div className="w-12 h-1 bg-gray-600 rounded-full"></div>
      </div>
      
      {/* 하단 - 계획 정보 + 장소 검색 */}
      <div 
        className="flex bg-white"
        style={{ height: `${panelHeight}vh` }}
      >
        {/* 좌측 - 여행 계획 정보 */}
        <TripPlanInfo
          planName={planName}
          numberOfPeople={numberOfPeople}
          tripDate={tripDate}
          planPlaces={planPlaces}
          dateList={dateList}
          handlePlanName={handlePlanName}
          handleNumberOfPeople={handleNumberOfPeople}
          handleDeletePlace={handleDeletePlace}
          setTripDate={setTripDate}
        />

        {/* 우측 - 장소 검색 */}
        <PlaceSearchSection
          itemsByRegion={itemsByRegion}
          dateList={dateList}
          currentDateIndex={currentDateIndex}
          searchPlaces={searchPlaces}
          planPlaces={planPlaces}
          setCurrentDateIndex={setCurrentDateIndex}
          setSearchPlaces={setSearchPlaces}
          handleTogglePlace={handleTogglePlace}
        />
      </div>
    </div>
  )
}
