import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import About from "./Components/pages/About";
import Contact from "./Components/pages/Contact";
import Home from "./Components/pages/Home";
import  Skills from "./Components/pages/Skills";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Skills" element={<Skills />} />
      </Routes>
    </>
  );
}

export default App;