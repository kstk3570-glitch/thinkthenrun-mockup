import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import CoinTrading from './pages/CoinTrading'
import Guide3D from './pages/Guide3D'
import Insights from './pages/Insights'
import AiGuide from './pages/AiGuide'
import PostPage from './pages/PostPage'
import NotFound from './pages/NotFound'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <Layout>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/coin-trading" element={<CoinTrading />} />
          <Route path="/services/3d-guide" element={<Guide3D />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/ai-guide" element={<AiGuide />} />
          <Route path="/insights/tools" element={<Navigate to="/ai-guide" replace />} />
          <Route path="/insights/:slug" element={<PostPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Layout>
  )
}
