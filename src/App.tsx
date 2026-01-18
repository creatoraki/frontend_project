import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import RemSolution from './pages/RemSolution'
import VwVhSolution from './pages/VwVhSolution'
import ScaleSolution from './pages/ScaleSolution'
import MediaQuerySolution from './pages/MediaQuerySolution'
import GridSolution from './pages/GridSolution'
import FlexboxSolution from './pages/FlexboxSolution'
import ClampSolution from './pages/ClampSolution'
import ContainerQuerySolution from './pages/ContainerQuerySolution'
import ViewportConcepts from './pages/ViewportConcepts'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="rem" element={<RemSolution />} />
        <Route path="vwvh" element={<VwVhSolution />} />
        <Route path="scale" element={<ScaleSolution />} />
        <Route path="viewport-concepts" element={<ViewportConcepts />} />
        <Route path="media-query" element={<MediaQuerySolution />} />
        <Route path="grid" element={<GridSolution />} />
        <Route path="flexbox" element={<FlexboxSolution />} />
        <Route path="clamp" element={<ClampSolution />} />
        <Route path="container-query" element={<ContainerQuerySolution />} />
      </Route>
    </Routes>
  )
}

export default App
