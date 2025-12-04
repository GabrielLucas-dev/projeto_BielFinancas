import { BrowserRouter, Route, Routes } from 'react-router'
import Home from "./pages/home/Home"
import About from './pages/about/About'
import Releases from './pages/releases/Releases'
import Wallet from './pages/wallet/Wallet'

function App() {

  return (
  <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/releases" element={<Releases />} />
        <Route path="/wallet" element={<Wallet />} />
    </Routes>
  </BrowserRouter> 
  )
}

export default App
