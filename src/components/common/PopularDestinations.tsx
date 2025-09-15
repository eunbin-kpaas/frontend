import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDestinations } from '../../data/destinations'
import { useRegionData } from '../../data/regions'

export default function PopularDestinations() {
  const { destinations, cityToProvinceMap } = useDestinations()
  const { regionData } = useRegionData()
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')

  // 지역명을 매핑하는 함수
  const getRegionPath = (destination: any) => {
    const displayName = destination.displayName.toLowerCase()
    
    // '지역 '으로 시작하는 경우 (예: '강원 강릉')
    if (displayName.includes('강원')) return 'gangwon'
    if (displayName.includes('경기')) return 'gyeonggi'
    if (displayName.includes('충청')) return 'chungcheong'
    if (displayName.includes('전라')) return 'jeolla'
    if (displayName.includes('경상')) return 'gyeongsang'
    
    // 단일 도시인 경우
    if (displayName === '서울') return 'seoul'
    if (displayName === '부산') return 'busan'
    if (displayName === '인천') return 'incheon'
    if (displayName === '대전') return 'daejeon'
    if (displayName === '광주') return 'gwangju'
    if (displayName === '대구') return 'daegu'
    if (displayName === '울산') return 'ulsan'
    if (displayName === '제주') return 'jeju'
    
    return null
  }

  // debounce: 500ms 후에 검색 업데이트
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // 검색 필터링 로직 (debouncedQuery 사용)
  const filteredDestinations = destinations.filter(destination => {
    const query = debouncedQuery.toLowerCase().trim()
    
    // 빈 검색어일 때 모두 보여주기
    if (!query) return true
    
    // 기본: displayName에 검색어가 포함되는 경우
    if (destination.displayName.toLowerCase().includes(query)) {
      return true
    }
    
    // 도시명으로 검색했을 때 해당 지역의 여행지들 반환
    const mappedProvince = cityToProvinceMap[query]
    if (mappedProvince && destination.displayName.toLowerCase().includes(mappedProvince)) {
      return true
    }
    
    return false
  })

  return (
    <section>
      <h2 className="text-2xl font-bold text-center mb-8">어디로 가시나요?</h2>
      
      {/* 검색바 */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="여행지를 검색해보세요... "
            className="block w-full pl-10 pr-3 py-5 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-point-basic focus:border-point-basic"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {filteredDestinations.map((destination, index) => {
          const regionPath = getRegionPath(destination)
          
          const CardContent = (
            <div className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-12 h-12 bg-point-basic/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="text-point-basic font-semibold">{index + 1}</span>
              </div>
              <h3 className="font-medium text-gray-900 text-sm">
                {destination.displayName}
              </h3>
            </div>
          )
          
          return regionPath ? (
            <Link key={destination.id} to={`/destination/${regionPath}`}>
              {CardContent}
            </Link>
          ) : (
            <div key={destination.id}>
              {CardContent}
            </div>
          )
        })}
      </div>
      
      {/* 검색 결과가 없을 때 메시지 */}
      {filteredDestinations.length === 0 && searchQuery && (
        <div className="text-center text-gray-500 mt-8">
          '{searchQuery}'에 해당하는 여행지를 찾을 수 없습니다.
        </div>
      )}
    </section>
  )
}
