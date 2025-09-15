import Slider from 'react-slick'
import PlaceDetailModal from './PlaceDetailModal'
import { useState } from 'react'

interface TouristSpot {
  id: string
  name: string
  image: string
  description: string
}

interface FeaturedAttractionsProps {
  regionId: string
}

export default function FeaturedAttractions({
  regionId,
}: FeaturedAttractionsProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedSpot, setSelectedSpot] = useState<TouristSpot | null>(null)

  const openModal = (spot: TouristSpot) => {
    setSelectedSpot(spot)
    setModalOpen(true)
  }

  // 임시 데이터 (나중에 DB에서 가져올 예정)
  const touristSpots: TouristSpot[] = [
    {
      id: '1',
      name: '우도봉우리',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '제주의 아름다운 해안 경관',
    },
    {
      id: '2',
      name: '성산일출',
      image:
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '일출 명소로 유명한 곳',
    },
    {
      id: '3',
      name: '한옥골',
      image:
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '전통 한옥의 아름다움',
    },
  ]

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  return (
    <section className="mb-12 px-8">
      <h2 className="text-2xl font-bold mb-6">대표 관광지</h2>

      <Slider {...settings}>
        {touristSpots.map((spot) => (
          <div key={spot.id} className="px-3">
            <div
              className="relative h-64 rounded-lg overflow-hidden cursor-pointer group mx-2"
              onClick={() => openModal(spot)}
            >
              <img
                src={spot.image}
                alt={spot.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-300" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-lg font-semibold mb-1">{spot.name}</h3>
                <p className="text-sm opacity-90">{spot.description}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* 모달 */}
      {selectedSpot && (
        <PlaceDetailModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          place={{
            id: selectedSpot.id,
            name: selectedSpot.name,
            category: '관광 명소',
            image: selectedSpot.image,
            location: selectedSpot.description,
            address: '제주특별자치도 제주시 구좌읍 만장굴길 182',
            phone: '02-000-0000',
          }}
          region="제주"
          type="attraction"
        />
      )}
    </section>
  )
}

// 커스텀 이전 화살표
function CustomPrevArrow(props: any) {
  const { onClick } = props
  return (
    <button
      onClick={onClick}
      className="absolute left-[-20px] top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:shadow-xl rounded-full p-4 transition-all z-10"
    >
      <svg
        className="w-5 h-5 text-gray-700"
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
  )
}

// 커스텀 다음 화살표
function CustomNextArrow(props: any) {
  const { onClick } = props
  return (
    <button
      onClick={onClick}
      className="absolute right-[-20px] top-1/2 transform -translate-y-1/2 bg-white shadow-lg hover:shadow-xl rounded-full p-4 transition-all z-10"
    >
      <svg
        className="w-5 h-5 text-gray-700"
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
  )
}
