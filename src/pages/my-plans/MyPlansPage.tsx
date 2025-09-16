import { useState } from 'react'
import type { TravelPlan } from '../../types/plan'
import { SAMPLE_PLANS } from '../../data/samplePlans'
import PlanCard from '../../components/my-plans/PlanCard'

export default function MyPlansPage() {
  // 실제로는 API 호출해서 가져올 데이터
  const [plans] = useState<TravelPlan[]>(SAMPLE_PLANS)
  const [activeTab, setActiveTab] = useState<'all' | 'planned' | 'past'>('all')

  // 간단한 필터링 (날짜 기준)
  const filteredPlans = plans.filter((plan) => {
    const today = new Date()
    const endDate = new Date(plan.endDate)

    if (activeTab === 'all') return true
    if (activeTab === 'planned') return endDate >= today
    if (activeTab === 'past') return endDate < today
    return true
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
      {/* 헤더 */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          여행 기록 ✈️
        </h1>
        <p className="text-gray-600">나만의 여행 계획을 관리해보세요</p>
      </div>

        {/* 탭 메뉴 */}
        <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'all'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            전체 보기
          </button>
          <button
            onClick={() => setActiveTab('planned')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'planned'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            예정된 여행
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'past'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            지난 여행
          </button>
        </div>

        {/* 계획 목록 */}
        {filteredPlans.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {activeTab === 'all'
                ? '아직 여행 계획이 없어요'
                : activeTab === 'planned'
                ? '예정된 여행이 없어요'
                : '지난 여행이 없어요'}
            </h3>
            <p className="text-gray-600 mb-4">
              새로운 여행 계획을 만들어보세요!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredPlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
