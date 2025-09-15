export default function TravelThemeSection() {
  return (
    <section className="relative rounded-lg overflow-hidden h-64 md:h-70 xl:h-90">
      {/* 배경 이미지 */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/tourist.jpg')" }}
      />
      <div className="absolute z-10 inset-0 bg-black-b1 opacity-40" />

      {/* 그라데이션 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />

      {/* 콘텐츠 */}
      <div className="relative z-10 p-8 text-white h-full flex flex-col justify-between">
        <div className="text-left">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            어떤 여행을 원하시나요?
          </h2>
          <p className="text-md opacity-90 mb-8">
            취향에 맞는 테마별 여행지를 추천해드려요
          </p>
        </div>

        {/* 하단 영역 */}
        <div className="flex items-end justify-between">
          {/* 태그 버튼들 - 왼쪽 */}
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white font-medium transition-all backdrop-blur-sm">
              #힐링
            </button>
            <button className="px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white font-medium transition-all backdrop-blur-sm">
              #쇼핑
            </button>
            <button className="px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white font-medium transition-all backdrop-blur-sm">
              #먹거리
            </button>
          </div>

          {/* 더 많은 취향 보러가기 버튼 - 오른쪽 */}
          <div className="text-sm text-white font-medium hover:text-bold">
            더 많은 취향 보러가기 &gt;
          </div>
        </div>
      </div>
    </section>
  )
}
