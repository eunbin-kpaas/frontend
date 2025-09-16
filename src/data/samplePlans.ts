import type { TravelPlan } from '../types/plan'

// 임시 샘플 데이터 (실제로는 DB에서 가져올 데이터)
export const SAMPLE_PLANS: TravelPlan[] = [
  {
    id: '1',
    name: '황금연휴에 가는 해외여행😊',
    startDate: '2025-05-01',
    endDate: '2025-05-07',
    peopleCount: 8,
    region: '유럽',
    createdAt: '2025-01-15T09:00:00Z'
  },
  {
    id: '2', 
    name: 'DUBAI TRIP',
    startDate: '2023-12-19',
    endDate: '2023-12-23',
    peopleCount: 2,
    region: '두바이',
    createdAt: '2023-11-10T14:30:00Z'
  },
  {
    id: '3',
    name: '제주도 3박4일 여행',
    startDate: '2024-08-15',
    endDate: '2024-08-18',
    peopleCount: 4,
    region: '제주',
    createdAt: '2024-07-20T16:00:00Z'
  }
]
