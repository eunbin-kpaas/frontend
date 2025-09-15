import LocalSpotCard from './LocalSpotCard'
import PlaceDetailModal from './PlaceDetailModal'
import { useState } from 'react'

interface LocalSpot {
  id: string
  name: string
  category: string
  rating: number
  description: string
  image: string
  price: string
}

interface RecommendedLocalSpotsProps {
  regionId: string
}

export default function RecommendedLocalSpots({
  regionId,
}: RecommendedLocalSpotsProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedSpot, setSelectedSpot] = useState<LocalSpot | null>(null)

  const openModal = (spot: LocalSpot) => {
    setSelectedSpot(spot)
    setModalOpen(true)
  }

  // 임시 데이터 (나중에 DB에서 가져올 예정)
  const localSpots: LocalSpot[] = [
    {
      id: '1',
      name: '제주식당',
      category: '맛집',
      rating: 4.5,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '2',
      name: '제주식당',
      category: '맛집',
      rating: 4.2,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '3',
      name: '제주식당',
      category: '맛집',
      rating: 4.8,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '4',
      name: '제주식당',
      category: '맛집',
      rating: 4.3,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '5',
      name: '제주식당',
      category: '맛집',
      rating: 4.6,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1639729250466-5932e246e88c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '6',
      name: '제주식당',
      category: '맛집',
      rating: 4.1,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1574263867128-25c3c67c4db6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '7',
      name: '제주식당',
      category: '맛집',
      rating: 4.4,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1578088207234-be2b70066e18?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
    {
      id: '8',
      name: '제주식당',
      category: '맛집',
      rating: 4.7,
      description:
        '제주 토종 흑돼지를 맛볼 수 있는 현지인 맛집입니다. 신선한 재료로 만든 음식이 일품',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      price: '2-3만원',
    },
  ]

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 text-left">추천 로컬 스팟</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {localSpots.slice(0, 8).map((spot, index) => (
          <LocalSpotCard
            key={spot.id}
            spot={spot}
            rank={index + 1}
            onClick={() => openModal(spot)}
          />
        ))}
      </div>

      {/* 모달 */}
      {selectedSpot && (
        <PlaceDetailModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          place={{
            id: selectedSpot.id,
            name: selectedSpot.name,
            category: selectedSpot.category,
            image: selectedSpot.image,
            location: '제주시 중앙로',
            address: '제주특별자치도 제주시 중앙로 123',
            phone: '064-123-4567',
            description: selectedSpot.description,
            rating: selectedSpot.rating,
          }}
          region="제주"
          type="localspot"
        />
      )}
    </section>
  )
}
