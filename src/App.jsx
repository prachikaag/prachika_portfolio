import "./index.css"
import {Route, BrowserRouter, MemoryRouter, Routes} from "react-router-dom"
import Navbar from "./components/Navbar"
import {Home, About, Projects, Contact} from "./pages"

// Inside Streamlit the app runs in a srcdoc iframe with no real URL,
// so routing is kept in memory there.
const Router = import.meta.env.MODE === "streamlit" ? MemoryRouter : BrowserRouter

const App = () => {
  return (
    <main className="bg-slate-300/20 min-h-screen">
        <Router>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/projects" element={<Projects/>}/>
                <Route path="/contact" element={<Contact/>}/>
            </Routes>
        </Router>
    </main>
  )
}

export default App