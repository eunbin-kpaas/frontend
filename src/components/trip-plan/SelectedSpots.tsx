interface TravelItem {
  id: string
  name: string
  category: string
  image: string
  location: string
  address?: string
  region: string
}

interface SelectedSpotsProps {
  itemsByRegion: Record<string, TravelItem[]>
  onSelectPlace: () => void
}

export default function SelectedSpots({ itemsByRegion, onSelectPlace }: SelectedSpotsProps) {
  const regions = Object.keys(itemsByRegion)
  const totalItems = Object.values(itemsByRegion).flat().length

  if (totalItems === 0) {
    return (
      <div className="p-3">
        <div className="text-center py-4 text-gray-500 text-sm">
          여행바구니가 비어있습니다
        </div>
      </div>
    )
  }

  return (
    <div className="p-3 border-b border-gray-200">
      <h3 className="text-sm font-medium text-gray-700 mb-3">선택된 장소들</h3>
      
      <div className="space-y-2 max-h-32 overflow-y-auto">
        {regions.map(region => (
          <div key={region} className="bg-gray-50 rounded-lg p-2">
            <div className="text-xs font-medium text-gray-600 mb-1">{region}</div>
            <div className="space-y-1">
              {itemsByRegion[region].slice(0, 2).map(item => (
                <div key={item.id} className="flex items-center gap-2">
                  {/* 이미지 자리 */}
                  <div className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center">
                    {/* TODO: 이미지가 들어갈 자리 */}
                    <span className="text-xs text-gray-500">IMG</span>
                  </div>
                  <span className="text-xs text-gray-700 truncate">{item.name}</span>
                </div>
              ))}
              {itemsByRegion[region].length > 2 && (
                <div className="text-xs text-gray-500">
                  +{itemsByRegion[region].length - 2}개 더
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <button
        onClick={onSelectPlace}
        className="w-full mt-2 text-xs text-point-basic hover:underline"
      >
        전체 보기
      </button>
    </div>
  )
}
