
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import GameDetails from './pages/GameDetails'
import Navbar from './components/Navbar'

import Home from './pages/Home'
import Games from './pages/Games'
import BuyingGuide from './pages/BuyingGuide'
import About from './pages/About'
import Reviews from './pages/Reviews'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/guide" element={<BuyingGuide />} />
        <Route path="/about" element={<About />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/games/:slug" element={<GameDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
