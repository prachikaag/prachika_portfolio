import "./index.css"
import { Route, BrowserRouter, MemoryRouter, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import World from "./world/World"
import { About, Projects, Contact } from "./pages"

// Inside Streamlit the app runs in a srcdoc iframe with no real URL,
// so routing is kept in memory there.
const Router = import.meta.env.MODE === "streamlit" ? MemoryRouter : BrowserRouter

const App = () => {
  return (
    <main className="app">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<World />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </main>
  )
}

export default App
