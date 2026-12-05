import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ContactDock from './components/ContactDock.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
      </main>
      <Footer />
      <ContactDock />
    </>
  )
}
