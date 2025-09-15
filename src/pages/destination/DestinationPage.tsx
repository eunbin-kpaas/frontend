import { useParams } from 'react-router-dom'
import { useRegionData } from '../../data/regions'
import FeaturedAttractions from '../../components/destination/FeaturedAttractions'
import RecommendedLocalSpots from '../../components/destination/RecommendedLocalSpots'
import PlaceSearch from '../../components/destination/PlaceSearch'

export default function DestinationPage() {
  const { regionId } = useParams<{ regionId: string }>()
  const { getRegionById } = useRegionData()

  const region = regionId ? getRegionById(regionId) : null

  if (!region) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            지역을 찾을 수 없습니다
          </h1>
          <p className="text-gray-600">
            요청하신 지역 정보가 존재하지 않습니다.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative w-full h-64 md:h-80">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${region.heroImage})` }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="relative z-10 h-full flex items-end">
          <div className="container mx-auto px-8 pb-8 text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              {region.displayName}
            </h1>
            <p className="text-lg text-white opacity-90">
              {region.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 space-y-24">
        {/* 대표 관광지 */}
        <FeaturedAttractions regionId={regionId!} />

        {/* 추천 로컬 스팟 */}
        <RecommendedLocalSpots regionId={regionId!} />

        {/* 장소 검색 */}
        <PlaceSearch regionId={regionId!} />
      </div>
    </div>
  )
}
