import { Route, Routes } from 'react-router-dom'
import { AppointmentModal } from './components/AppointmentModal.tsx'
import { BagDrawer } from './components/BagDrawer.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { ScrollToTop } from './components/ScrollToTop.tsx'
import { CollectionsPage } from './pages/CollectionsPage.tsx'
import { CreditsPage } from './pages/CreditsPage.tsx'
import { HeritagePage } from './pages/HeritagePage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { ProductPage } from './pages/ProductPage.tsx'
import { SalonsPage } from './pages/SalonsPage.tsx'

export default function App() {
  return (
    <div className="min-h-svh bg-[var(--ivory)] text-[var(--ink)]">
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:slug" element={<CollectionsPage />} />
          <Route path="/pieces/:slug" element={<ProductPage />} />
          <Route path="/heritage" element={<HeritagePage />} />
          <Route path="/salons" element={<SalonsPage />} />
          <Route path="/credits" element={<CreditsPage />} />
          <Route
            path="*"
            element={
              <section className="mx-auto max-w-3xl px-5 py-24 text-center">
                <h1 className="serif text-5xl">Page not found</h1>
                <a href="/" className="btn btn-solid mt-8">
                  Return to the Maison
                </a>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
      <BagDrawer />
      <AppointmentModal />
    </div>
  )
}
