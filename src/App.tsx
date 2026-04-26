import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Accueil } from './pages/Accueil'
import { ConseilSpirituel } from './pages/ConseilSpirituel'
import { Creator } from './pages/Creator'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/conseil-spirituel" element={<ConseilSpirituel />} />
        <Route path="/creator" element={<Creator />} />
        <Route path="/recits-vivants" element={<Navigate to="/" replace />} />
        <Route path="/histoires-audio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
