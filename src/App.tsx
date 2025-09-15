import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { TravelBagProvider } from './contexts/TravelBagContext'
import './App.css'

function App() {
  return (
    <TravelBagProvider>
      <RouterProvider router={router} />
    </TravelBagProvider>
  )
}

export default App
