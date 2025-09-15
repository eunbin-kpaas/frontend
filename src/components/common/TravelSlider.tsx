import { useState, useRef } from 'react'
import Slider from 'react-slick'

const destinations = [
  {
    name: '강원 묵호',
    subtitle: '혼자 여행하기 좋은 조용한 도시',
    features: ['추암촛대바위', '묵호항', '추암해수욕장'],
    tags: ['조용함', '바다', '혼여행', '가족여행', '힐링', '자연'],
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
  },
  {
    name: '제주 올레길',
    subtitle: '제주의 아름다운 해안선을 따라 걷는 특별한 경험',
    features: ['올레길 코스', '해안 절경', '제주 맛집'],
    tags: ['힐링', '바다', '트레킹', '사진'],
    image:
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: '경주 불국사',
    subtitle: '천년의 역사가 살아있는 도시',
    features: ['불국사', '석굴암', '첨성대'],
    tags: ['역사', '문화', '유적지', '가족여행'],
    image:
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
  },
]

export default function TravelSlider() {
  const sliderRef = useRef<any>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState(
    destinations[0]
  )

  const nextSlide = () => {
    sliderRef.current?.slickNext()
  }

  const prevSlide = () => {
    sliderRef.current?.slickPrev()
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    beforeChange: (current: number, next: number) => {},
  }

  return (
    <div className="relative px-16">
      {/* 왼쪽 화살표 - 이미지 밖 */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:shadow-xl rounded-full p-3 transition-all z-10"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* 오른쪽 화살표 - 이미지 밖 */}
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:shadow-xl rounded-full p-3 transition-all z-10"
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* 슬라이더 컨테이너 */}
      <Slider ref={sliderRef} {...settings}>
        {destinations.map((destination, index) => (
          <div key={index}>
            <div className="relative h-64 md:h-80 xl:h-[410px] rounded-lg overflow-hidden cursor-pointer group">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />

              {/* hover 시 어두운 배경 */}
              <div className="absolute inset-0 bg-black-b1 opacity-0 group-hover:opacity-40 transition-opacity duration-300" />

              {/* 기본 콘텐츠 (항상 표시) */}
              <div className="absolute inset-0 flex items-center justify-center group-hover:hidden">
                <div className="text-white text-center">
                  <h3 className="text-2xl font-semibold mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-sm opacity-90">{destination.subtitle}</p>
                </div>
              </div>

              {/* hover 시 상세 콘텐츠 */}
              <div className="absolute inset-0 text-white px-16 py-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between">
                <div className="text-left">
                  <h3 className="text-3xl font-bold mb-2">
                    {destination.name}
                  </h3>
                  <p className="text-lg mb-4">{destination.subtitle}</p>
                  <div className="ml-2">
                    <p className="text-base mb-2">가볼만한 곳</p>

                    {/* 특징 리스트 */}
                    <ul className="space-y-1 mb-6">
                      {destination.features.map((feature, index) => (
                        <li key={index} className="text-sm">
                          - {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 하단 영역 */}
                <div className="flex items-end justify-between">
                  {/* 태그들 - 왼쪽 정렬 */}
                  <div className="flex flex-wrap gap-2">
                    {destination.tags.map((tag, index) => (
                      <span key={index} className="text-sm font-medium">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* 더보기 버튼 - 오른쪽 하단 */}
                  <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded text-sm font-medium transition-all">
                    더보기 &gt;
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
