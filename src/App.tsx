
import { Navigate, Route, Routes, BrowserRouter } from "react-router-dom";

import SiteLayout from "./components/SiteLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Development from "./pages/Development";
import Updates from "./pages/Updates";
import Leadership from "./pages/Leadership";
import Gallery from "./pages/Gallery";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";

export default function App() {
  return (
     <BrowserRouter>
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/development" element={<Development />} />
        <Route path="/updates" element={<Updates />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
    </BrowserRouter>
  );
}
