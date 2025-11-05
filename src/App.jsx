import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './routes/Home'
import Practice from './routes/Practice'
import Summary from './routes/Summary'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
