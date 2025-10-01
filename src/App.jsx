import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import Confirmation from "./pages/Confirmation";
import Contact from "./pages/Contact";
import Impressum from "./pages/Impressum";
import PrivacyNotice from "./pages/PrivacyNotice";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/impressum" element={<Impressum />} />
        <Route path="/privacy-notice" element={<PrivacyNotice />} />
      </Routes>
    </Router>
  );
}
