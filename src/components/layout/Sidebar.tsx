import { useEffect } from 'react'
import { Link } from 'react-router-dom'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'block' : 'hidden'}`}>
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />

      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-3 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-point-basic">LocalTrip</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700"
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <div className="mb-8">
            <Link
              to="/auth/login"
              onClick={onClose}
              className="block text-2xl font-semibold text-point-basic hover:text-point-hover transition-colors cursor-pointer my-7 "
            >
              로그인/회원가입
            </Link>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/auth/login"
                  onClick={onClose}
                  className="block text-gray-600 hover:text-gray-900"
                >
                  내 계획
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  onClick={onClose}
                  className="block text-gray-600 hover:text-gray-900"
                >
                  인기 여행지 top 10
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  onClick={onClose}
                  className="block text-gray-600 hover:text-gray-900"
                >
                  테마별 여행지 보기
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <div className="relative h-48 bg-gradient-to-br from-point-basic to-purple-600">
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-lg font-semibold mb-2">
                어떤 여행을 원하시나요?
              </h4>
              <p className="text-sm opacity-90">
                취향에 맞는 다양한 여행 코스로 안내해드려요
              </p>
              <div className="flex gap-2 mt-4">
                <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                  #힐링
                </span>
                <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                  #호캉스
                </span>
                <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm">
                  #역사기행
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              어디로 가시나요?
            </h4>
            <div className="space-y-3">
              <Link to="/" className="block text-gray-600 hover:text-gray-900">
                국내 여행지 찾기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
