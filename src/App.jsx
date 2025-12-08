import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import FilterAndMap from './pages/00.FilterAndMap'
import EventHandlers from './pages/01.EventHandlers'
import Props from './pages/02.Props'
import States from './pages/03.States'
import ReactLifecycleMethods from './pages/04.ReactLifecycleMethods'
import Hooks from "./pages/05.Hooks"
import LazyLoading from './pages/09.LazyLoading'
import TanStackQuery from './pages/10.TanStackQuery'
import Redux from './pages/11.Redux'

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
        <Route path="/lazy-loading" element={<LazyLoading />} />
        <Route path="/tanstack-query" element={<TanStackQuery />} />
        <Route path="/redux" element={<Redux />} />
      </Routes>
    </Router>
  )
}

export default App
