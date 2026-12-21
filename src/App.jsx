import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Mapping from './pages/Mapping'
import Spraying from './pages/Spraying'
import Monitoring from './pages/Monitoring'
import Shading from './pages/Shading'
import Fleet from './pages/Fleet'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Modeling3D from './pages/Modeling3D'
import DroneMavic3M from './pages/DroneMavic3M'
import DroneAgrasT100 from './pages/DroneAgrasT100'
import SEOLanding from './pages/SEOLanding'
import SprayCalculator from './pages/SprayCalculator'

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
          <Route path="/nadzor" element={<Monitoring />} />
          <Route path="/sencenje" element={<Shading />} />
          <Route path="/modeliranje" element={<Modeling3D />} />
          <Route path="/flota" element={<Fleet />} />
          <Route path="/flota/mavic-3m" element={<DroneMavic3M />} />
          <Route path="/flota/agras-t100" element={<DroneAgrasT100 />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/kalkulator-prskanja" element={<SprayCalculator />} />
          <Route path="/:usluga/:kultura/:lokacija" element={<SEOLanding />} />
          <Route path="/:usluga/:slug" element={<SEOLanding />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
