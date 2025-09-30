// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileActionButtons from "./components/MobileActionButtons";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import WebsiteDevelopmentPage from "./components/WebsiteDevelopmentPage";
import DigitalMarketingPage from "./components/DigitalMarketingPage";

// Import service pages
// import WebsiteDevelopment from "./components/services/WebsiteDevelopment";
// import DigitalMarketing from "./components/services/DigitalMarketing";
// import AppDevelopment from "./components/services/AppDevelopment";
// import VideoDevelopment from "./components/services/VideoDevelopment";

function App() {
  return (
    <div className="font-sans text-gray-800 overflow-hidden">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* ✅ Dropdown service routes */}
        <Route
          path="/services/website-development"
          element={<WebsiteDevelopmentPage />}
        />
        <Route
          path="/services/digital-marketing"
          element={<DigitalMarketingPage />}
        />
        {/* <Route
          path="/services/app-development"
          element={<AppDevelopment />}
        />
        <Route
          path="/services/video-development"
          element={<VideoDevelopment />}
        /> */}
      </Routes>

      <Footer />
      <MobileActionButtons />
    </div>
  );
}

export default App;
