export interface RegionData {
  id: string
  name: string
  displayName: string
  heroImage: string
  description: string
}

export const regionData: RegionData[] = [
  {
    id: 'jeju',
    name: 'jeju',
    displayName: '제주',
    heroImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '아름다운 자연과 독특한 문화가 어우러진 섬'
  },
  {
    id: 'busan',
    name: 'busan', 
    displayName: '부산',
    heroImage: 'https://images.unsplash.com/photo-1578088207234-be2b70066e18?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '바다와 도시가 만나는 항구도시'
  },
  {
    id: 'gangwon',
    name: 'gangwon',
    displayName: '강원',
    heroImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '청정 자연과 눈부신 해안선이 펼쳐진 곳'
  },
  {
    id: 'gyeonggi',
    name: 'gyeonggi',
    displayName: '경기',
    heroImage: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '수도권의 문화와 자연이 조화로운 지역'
  },
  {
    id: 'chungcheong',
    name: 'chungcheong',
    displayName: '충청',
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '역사와 전통이 살아있는 한국의 중심부'
  },
  {
    id: 'jeolla',
    name: 'jeolla',
    displayName: '전라',
    heroImage: 'https://images.unsplash.com/photo-1639729250466-5932e246e88c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '맛과 멋이 살아있는 문화의 고장'
  },
  {
    id: 'gyeongsang',
    name: 'gyeongsang',
    displayName: '경상',
    heroImage: 'https://images.unsplash.com/photo-1574263867128-25c3c67c4db6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
    description: '천년 고도의 역사와 전통이 깃든 땅'
  }
]

export const useRegionData = () => {
  return {
    regionData,
    getRegionById: (id: string) => regionData.find(region => region.id === id),
    getRegionByName: (name: string) => regionData.find(region => region.name === name)
  }
}
