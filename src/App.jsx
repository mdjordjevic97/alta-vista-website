import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Mapping from './pages/Mapping'
import Spraying from './pages/Spraying'
import Analysis from './pages/Analysis'
import Monitoring from './pages/Monitoring'
import Shading from './pages/Shading'
import Fleet from './pages/Fleet'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mapiranje" element={<Mapping />} />
          <Route path="/prskanje" element={<Spraying />} />
          <Route path="/analiza" element={<Analysis />} />
          <Route path="/nadzor" element={<Monitoring />} />
          <Route path="/sencenje" element={<Shading />} />
          <Route path="/flota" element={<Fleet />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
