import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import FilterAndMap from './pages/00.FilterAndMap'
import EventHandlers from './pages/01.EventHandlers'
import Props from './pages/02.Props'
import States from './pages/03.States'
import ReactLifecycleMethods from './pages/04.ReactLifecycleMethods'
import Hooks from "./pages/05.Hooks"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filter-and-map" element={<FilterAndMap />} />
        <Route path="/event-handlers" element={<EventHandlers />} />
        <Route path="/props" element={<Props />} />
        <Route path="/states" element={<States />} />
        <Route path="/react-lifecycle-methods" element={<ReactLifecycleMethods />} />
        <Route path="/hooks" element={<Hooks />} />
      </Routes>
    </Router>
  )
}

export default App
