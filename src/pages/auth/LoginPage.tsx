import { Link } from 'react-router-dom'

export default function LoginPage() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">로그인</h1>
        <p className="text-gray-600">Local Trip 계정으로 로그인하세요</p>
      </div>

      <form className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            이메일
          </label>
          <input
            type="email"
            id="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-point-basic"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            비밀번호
          </label>
          <input
            type="password"
            id="password"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-point-basic"
            placeholder="••••••••"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className="text-sm text-gray-600">로그인 상태 유지</span>
          </label>
          <a href="#" className="text-sm text-point-basic hover:text-point-hover">
            비밀번호 찾기
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-point-basic text-white py-2 px-4 rounded-md hover:bg-point-hover transition-colors"
        >
          로그인
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-gray-600">
          계정이 없으신가요?{' '}
          <Link to="/auth/register" className="text-point-basic hover:text-point-hover">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  )
}
