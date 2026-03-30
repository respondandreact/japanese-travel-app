import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TTSProvider } from './context/TTSContext'
import { DarkModeProvider } from './context/DarkModeContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Lessons from './pages/Lessons'
import Practice from './pages/Practice'
import Review from './pages/Review'
import Dialogue from './pages/Dialogue'
import CheatSheet from './pages/CheatSheet'

export default function App() {
  return (
    <DarkModeProvider>
      <TTSProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-stone-50 dark:bg-gray-950 transition-colors duration-200">
            <Navbar />
            <main className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/lessons" element={<Lessons />} />
                <Route path="/practice" element={<Practice />} />
                <Route path="/review" element={<Review />} />
                <Route path="/dialogue" element={<Dialogue />} />
                <Route path="/cheatsheet" element={<CheatSheet />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </TTSProvider>
    </DarkModeProvider>
  )
}
