import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Donate from './pages/Donate'
import Contact from './pages/Contact'
import GalleryPage from './pages/GalleryPage'
import StoriesPage from './pages/StoriesPage'
import StoryDetail from './pages/StoryDetail'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/doe" element={<Donate />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="/galeria" element={<GalleryPage />} />
        <Route path="/historias" element={<StoriesPage />} />
        <Route path="/historias/:slug" element={<StoryDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
