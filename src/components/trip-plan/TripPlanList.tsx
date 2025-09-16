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

interface TripPlanListProps {
  dayNumber: number
  date: Date
  places: UserPlace[]
  handleDeletePlace: (place: UserPlace) => void
}

export default function TripPlanList({
  dayNumber,
  date,
  places,
  handleDeletePlace,
}: TripPlanListProps) {
  const formatDate = (date: Date) => {
    const month = date.getMonth() + 1
    const day = date.getDate()
    const days = ['일', '월', '화', '수', '목', '금', '토']
    const dayOfWeek = days[date.getDay()]
    return `${month}/${day}(${dayOfWeek})`
  }

  return (
    <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
      {/* 날짜 헤더 */}
      <div className="mb-3 py-2 px-4 bg-second-basic text-white rounded-lg flex justify-between items-center">
        <h3 className="font-bold text-base">{dayNumber}일차</h3>
        <p className="text-xs opacity-90">{formatDate(date)}</p>
      </div>

      {/* 장소 목록 */}
      {places.length === 0 ? (
        <div className="text-center py-4 text-gray-500 text-xs">
          아직 추가된 장소가 없습니다
        </div>
      ) : (
        <div className="space-y-2">
          {places
            .sort((a, b) => a.locationSequence - b.locationSequence)
            .map((place) => (
              <div
                key={`${place.daySequence}-${place.locationSequence}`}
                className="bg-white rounded-lg p-2 flex items-center gap-2 shadow-sm"
              >
                {/* 순서 번호 */}
                <div className="w-5 h-5 bg-second-basic text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {place.locationSequence}
                </div>

                {/* 장소 이미지 */}
                <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                  {/* TODO: 이미지가 들어갈 자리 */}
                  <span className="text-xs text-gray-500">IMG</span>
                </div>

                {/* 장소 정보 */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-xs truncate">
                    {place.name}
                  </h4>
                  <p className="text-xs text-gray-500 truncate">
                    {place.location}
                  </p>
                  <span className="inline-block px-1 py-0.5 bg-gray-100 text-xs text-gray-600 rounded mt-1">
                    {place.category}
                  </span>
                </div>

                {/* 삭제 버튼 */}
                <button
                  onClick={() => handleDeletePlace(place)}
                  className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg
                    className="w-3 h-3"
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
            ))}
        </div>
      )}
    </div>
  )
}
