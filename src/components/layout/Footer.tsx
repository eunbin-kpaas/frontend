export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold mb-2">Local Trip</h3>
            <p className="text-gray-300 text-xs">국내 여행지 정보 플랫폼</p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-2">고객지원</h4>
            <ul className="space-y-1 text-xs text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  자주 묻는 질문
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  고객센터
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  공지사항
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
          <p>&copy; 2025 Local Trip. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
