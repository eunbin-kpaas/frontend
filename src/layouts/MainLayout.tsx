import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import TravelBagButton from '../components/travel-bag/TravelBagButton'

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
      
      {/* 여행바구니 버튼 */}
      <TravelBagButton />
    </div>
  )
}
