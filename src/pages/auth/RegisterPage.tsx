import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">회원가입</h1>
        <p className="text-gray-600">Local Trip과 함께 시작하세요</p>
      </div>

      <form className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            이름
          </label>
          <input
            type="text"
            id="name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-point-basic"
            placeholder="홍길동"
          />
        </div>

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

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
            비밀번호 확인
          </label>
          <input
            type="password"
            id="confirmPassword"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-point-basic"
            placeholder="••••••••"
          />
        </div>

        <div className="flex items-center">
          <input type="checkbox" id="terms" className="mr-2" />
          <label htmlFor="terms" className="text-sm text-gray-600">
            <a href="#" className="text-point-basic hover:text-point-hover">이용약관</a> 및{' '}
            <a href="#" className="text-point-basic hover:text-point-hover">개인정보처리방침</a>에 동의합니다
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-point-basic text-white py-2 px-4 rounded-md hover:bg-point-hover transition-colors"
        >
          회원가입
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-gray-600">
          이미 계정이 있으신가요?{' '}
          <Link to="/auth/login" className="text-point-basic hover:text-point-hover">
            로그인
          </Link>
        </p>
      </div>
    </div>
  )
}
