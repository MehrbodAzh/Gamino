import { BrowserRouter, Routes, Route } from 'react-router-dom'
import GameDetails from './pages/GameDetails'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Games from './pages/Games'
import BuyingGuide from './pages/BuyingGuide'
import About from './pages/About'
import Reviews from './pages/Reviews'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
          <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/guide" element={<BuyingGuide />} />
            <Route path="/about" element={<About />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/games/:slug" element={<GameDetails />} />
            <Route path="*" element={<h1>404 - صفحه ای پیدا نشد</h1>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App