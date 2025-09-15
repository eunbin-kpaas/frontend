interface LocalSpot {
  id: string
  name: string
  category: string
  rating: number
  description: string
  image: string
  price: string
}

interface LocalSpotCardProps {
  spot: LocalSpot
  rank?: number
  onClick?: () => void
}

export default function LocalSpotCard({
  spot,
  rank,
  onClick,
}: LocalSpotCardProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={spot.image}
          alt={spot.name}
          className="w-full h-32 object-cover"
        />
        {rank && (
          <div className="absolute top-2 left-2 bg-point-basic text-white text-xs font-bold px-2 py-1 rounded">
            {rank}
          </div>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-sm text-gray-900 line-clamp-1">
            {spot.name}
          </h3>
          <div className="flex items-center text-xs text-gray-500 ml-2">
            <span className="text-yellow-400">★</span>
            <span className="ml-1">{spot.rating}</span>
          </div>
        </div>

        <p className="text-xs text-gray-600 mb-2 line-clamp-2">
          {spot.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-point-basic font-medium">
            {spot.category}
          </span>
          <span className="text-xs text-gray-500">{spot.price}</span>
        </div>
      </div>
    </div>
  )
}
