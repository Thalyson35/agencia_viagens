import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import './App.css'
import Header from './componentes/Header'
import Home from './componentes/Home'
import Footer from './componentes/Footer'
import Escocia from './componentes/Escocia'
import Aruba from './componentes/Aruba'
import Muralha from './componentes/Muralha'
import GrandCanyon from './componentes/GrandCanyon'

function App() {
  return (
    <main>
      <Router>
          <Header />
          <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/Escocia' element={<Escocia />} />
              <Route path='/Aruba' element={<Aruba />} />
              <Route path='/Muralha' element={<Muralha />} />
              <Route path='GrandCanyon' element={<GrandCanyon />} />
          </Routes>
          <Footer />
      </Router>
    </main>
  )
}

export default App
