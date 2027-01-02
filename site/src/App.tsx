import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Factory from './pages/Factory'
import Products from './pages/Products'
import Order from './pages/Order'
import Services from './pages/Services'
import CoinTrading from './pages/CoinTrading'
import Boramae from './pages/Boramae'
import Seoul from './pages/Seoul'
import Race from './pages/Race'
import Insights from './pages/Insights'
import AiGuide from './pages/AiGuide'
import Skills from './pages/Skills'
import Career from './pages/Career'
import CareerMajor from './pages/CareerMajor'
import CareerJobs from './pages/CareerJobs'
import CareerType from './pages/CareerType'
import CareerFuture from './pages/CareerFuture'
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
          <Route path="/services/factory" element={<Factory />} />
          <Route path="/services/factory/products" element={<Products />} />
          <Route path="/services/factory/order" element={<Order />} />
          <Route path="/services/coin-trading" element={<CoinTrading />} />
          <Route path="/services/boramae" element={<Boramae />} />
          <Route path="/services/seoul" element={<Seoul />} />
          <Route path="/services/race" element={<Race />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/ai-guide" element={<AiGuide />} />
          <Route path="/ai-guide/skills" element={<Skills />} />
          <Route path="/career" element={<Career />} />
          <Route path="/career/majors/:id" element={<CareerMajor />} />
          <Route path="/career/jobs" element={<CareerJobs />} />
          <Route path="/career/type" element={<CareerType />} />
          <Route path="/career/future" element={<CareerFuture />} />
          <Route path="/insights/tools" element={<Navigate to="/ai-guide" replace />} />
          <Route path="/insights/:slug" element={<PostPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Layout>
  )
}
