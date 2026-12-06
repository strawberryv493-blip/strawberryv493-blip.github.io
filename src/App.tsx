import { AnimatePresence, MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { PageTransition } from './components/PageTransition'
import { ScrollProgress } from './components/ScrollProgress'
import { useScrollToTop } from './hooks/useScrollToTop'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Journal } from './pages/Journal'
import { JournalDetail } from './pages/JournalDetail'
import { NotFound } from './pages/NotFound'
import { Playground } from './pages/Playground'
import { ProjectDetail } from './pages/ProjectDetail'
import { Projects } from './pages/Projects'

function AppShell() {
  useScrollToTop()
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-white focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:inline-flex"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/playground" element={<Playground />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/journal/:slug" element={<JournalDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </AnimatePresence>
        </main>

        <Footer />
        <div
          className="noise-overlay pointer-events-none fixed inset-0 z-[80] opacity-[0.022]"
          aria-hidden="true"
        />
      </div>
    </MotionConfig>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ErrorBoundary>
  )
}
