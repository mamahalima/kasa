import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home'
import APropos from './pages/APropos'
import Logement from './pages/Logement'
import NotFound from './pages/NotFound'
import './styles/layout/_layout.scss'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main>
          <div className="page-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<APropos />} />
              <Route path="/logement/:id" element={<Logement />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
export default App