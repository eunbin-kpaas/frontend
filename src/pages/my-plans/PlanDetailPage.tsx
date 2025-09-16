import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import type { TravelPlan } from '../../types/plan'
import { SAMPLE_PLANS } from '../../data/samplePlans'

export default function PlanDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [plan, setPlan] = useState<TravelPlan | null>(null)

  useEffect(() => {
    // 실제로는 API 호출: getPlanById(id)
    const foundPlan = SAMPLE_PLANS.find((p) => p.id === id)
    setPlan(foundPlan || null)
  }, [id])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.getMonth() + 1
    const day = date.getDate()
    const days = ['일', '월', '화', '수', '목', '금', '토']
    const dayOfWeek = days[date.getDay()]
    return `${month}/${day}(${dayOfWeek})`
  }

  if (!plan) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="text-6xl mb-4">😅</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">계획을 찾을 수 없어요</h2>
            <p className="text-gray-600 mb-4">요청하신 여행 계획이 존재하지 않습니다.</p>
            <button
              onClick={() => navigate('/my-plans')}
              className="px-4 py-2 bg-point-basic text-white rounded-lg hover:bg-point-basic/80 transition-colors"
            >
              목록으로 돌아가기
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* 헤더 */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/my-plans')}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            목록으로
          </button>
        </div>

        {/* 계획 정보 */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          {/* 썸네일 이미지 */}
          <div className="w-full h-48 bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-6xl mb-2">🌍</div>
              <div className="text-lg">{plan.region} 여행</div>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <span>{formatDate(plan.startDate)} - {formatDate(plan.endDate)}</span>
            <span>인원: {plan.peopleCount}명</span>
            <span>지역: {plan.region}</span>
          </div>
        </div>

        {/* 일정 정보 - 임시로 빈 상태 */}
        <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
          <div className="text-gray-400 text-6xl mb-4">📅</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">상세 일정</h3>
          <p className="text-gray-600 mb-4">
            이 계획의 상세 일정을 여기에 표시할 예정입니다.
          </p>
          <div className="text-sm text-gray-500">
            실제로는 DB에서 이 계획({plan.id})에 포함된 장소들과 일정을 불러와서 표시합니다.
          </div>
        </div>
      </div>
    </div>
  )
}
