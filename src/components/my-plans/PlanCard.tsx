import { useNavigate } from 'react-router-dom'
import type { TravelPlan } from '../../types/plan'

interface PlanCardProps {
  plan: TravelPlan
}

export default function PlanCard({ plan }: PlanCardProps) {
  const navigate = useNavigate()

  const formatDateRange = (startDate: string, endDate: string) => {
    const start = new Date(startDate)
    const end = new Date(endDate)

    const startMonth = start.getMonth() + 1
    const startDay = start.getDate()
    const endMonth = end.getMonth() + 1
    const endDay = end.getDate()

    return `${startMonth}.${startDay
      .toString()
      .padStart(2, '0')}. ~ ${endMonth}.${endDay.toString().padStart(2, '0')}.`
  }

  const getStatusBadge = (endDate: string) => {
    const today = new Date()
    const end = new Date(endDate)

    if (end >= today) {
      return (
        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
          예정
        </span>
      )
    } else {
      return (
        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
          완료
        </span>
      )
    }
  }

  const handleClick = () => {
    navigate(`/my-plans/${plan.id}`)
  }

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start gap-4">
        {/* 썸네일 이미지 */}
        <div className="w-24 h-24 bg-gray-300 rounded-lg flex-shrink-0 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="text-2xl mb-1">🌍</div>
            <div className="text-xs">{plan.region}</div>
          </div>
        </div>

        {/* 계획 정보 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-bold text-gray-900 truncate pr-2">
              {plan.name}
            </h3>
            {getStatusBadge(plan.endDate)}
          </div>

          <div className="text-sm text-gray-600 mb-1">
            {formatDateRange(plan.startDate, plan.endDate)}
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>인원: {plan.peopleCount}명</span>
            <span>지역: {plan.region}</span>
          </div>
        </div>

        {/* 우측 화살표 */}
        <div className="flex items-center text-gray-400">
          <svg
            className="w-5 h-5"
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
        </div>
      </div>
    </div>
  )
}
