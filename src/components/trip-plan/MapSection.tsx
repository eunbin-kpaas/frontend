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

interface MapSectionProps {
  planPlaces: UserPlace[]
}

export default function MapSection({ planPlaces }: MapSectionProps) {
  return (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center border-b border-gray-200">
      {/* TODO: 지도가 들어갈 자리 */}
      <div className="w-full h-full bg-gray-300 flex items-center justify-center relative">
        {/* 지도 영역 표시 */}
        <div className="text-center text-gray-600">
          <div className="text-4xl mb-4">🗺️</div>
          <div className="text-2xl font-bold mb-4">지도 영역</div>
          <div className="text-lg mb-2">
            선택된 장소: {planPlaces.length}개
          </div>
          {planPlaces.length > 0 && (
            <div className="text-sm bg-white bg-opacity-80 rounded-lg p-4 max-w-md">
              <div className="font-medium mb-2">최근 추가된 장소:</div>
              {planPlaces.slice(-3).map(place => (
                <div key={`${place.daySequence}-${place.locationSequence}`} className="text-xs">
                  {place.daySequence}일차 - {place.name}
                </div>
              ))}
              {planPlaces.length > 3 && (
                <div className="text-xs text-gray-500 mt-1">
                  ... 외 {planPlaces.length - 3}개
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* 지도 컨트롤 버튼들 (추후 추가 예정) */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white shadow-lg rounded-lg flex items-center justify-center hover:bg-gray-50">
            <span className="text-lg">+</span>
          </button>
          <button className="w-10 h-10 bg-white shadow-lg rounded-lg flex items-center justify-center hover:bg-gray-50">
            <span className="text-lg">-</span>
          </button>
        </div>
      </div>
    </div>
  )
}
