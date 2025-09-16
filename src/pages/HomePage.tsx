//import Tmo from '../components/common/Tmo'
import TravelSlider from '../components/common/TravelSlider'
import TravelThemeSection from '../components/common/TravelThemeSection'
import PopularDestinations from '../components/common/PopularDestinations'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center pt-16 pb-5">
        <h1 className="text-3xl md:text-[40px] font-extrabold text-black-b1 mb-6">
          요즘 뜨는 국내 여행지
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          숨겨진 명소부터 인기 여행지까지, 당신만의 특별한 여행을 계획해보세요!
        </p>

        {/* 이미지 슬라이더 영역 */}
        <div className="mb-5">
          <TravelSlider />
        </div>
      </section>

      {/* 여행 테마 섹션 */}
      <div className="mb-5">
        <TravelThemeSection />
      </div>

      <PopularDestinations />
      </div>
    </div>
  )
}
