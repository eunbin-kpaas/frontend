import TripPlanList from './TripPlanList'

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

interface TripPlanBoxProps {
  planPlaces: UserPlace[]
  dateList: Date[]
  handleDeletePlace: (place: UserPlace) => void
}

export default function TripPlanBox({ planPlaces, dateList, handleDeletePlace }: TripPlanBoxProps) {
  return (
    <div className="h-full flex flex-col">
      {/* 순서 수정 버튼 */}
      <div className="p-3 pb-2 flex-shrink-0">
        <button className="text-sm text-point-basic hover:underline">
          순서 수정
        </button>
      </div>

      {/* 일차별 계획 목록 */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        <div className="space-y-3">
          {dateList.map((date, index) => {
            const dayPlaces = planPlaces.filter(place => place.daySequence === index + 1)
            
            return (
              <TripPlanList
                key={index}
                dayNumber={index + 1}
                date={date}
                places={dayPlaces}
                handleDeletePlace={handleDeletePlace}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
