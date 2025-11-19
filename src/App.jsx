import { BrowserRouter, Routes, Route } from "react-router"
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from "@/pages/Home/Home"
import Collection from "@/pages/Collection/Collection"
import Contact from "@/pages/Contact/Contact"
import About from "@/pages/About/About"
import Navbar from '@/components/Navbar/Navbar';





function App() {

  return (
    <BrowserRouter>
     <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/about" element={<About />} />
    </Routes>
    </BrowserRouter>

  )
}

export default App
