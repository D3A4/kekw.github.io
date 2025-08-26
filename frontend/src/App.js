import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";

// Web Hosting Pages
import CpanelHosting from "./pages/CpanelHosting";
import CpanelReseller from "./pages/CpanelReseller";
import CorporateHosting from "./pages/CorporateHosting";

// Domain Page
import Domain from "./pages/Domain";

// Server Pages
import VDS from "./pages/VDS";
import DedicatedServer from "./pages/DedicatedServer";
import PerformanceServer from "./pages/PerformanceServer";

// Game Server Pages
import Minecraft from "./pages/Minecraft";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <div className="min-h-screen bg-black text-white">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            {/* Web Hosting Routes */}
            <Route path="/cpanel-hosting" element={<CpanelHosting />} />
            <Route path="/cpanel-reseller" element={<CpanelReseller />} />
            <Route path="/corporate-hosting" element={<CorporateHosting />} />
            
            {/* Domain Route */}
            <Route path="/domain" element={<Domain />} />
            
            {/* Server Routes */}
            <Route path="/vds" element={<VDS />} />
            <Route path="/dedicated-server" element={<DedicatedServer />} />
            <Route path="/performance-server" element={<PerformanceServer />} />
            
            {/* Game Server Routes */}
            <Route path="/minecraft" element={<Minecraft />} />
          </Routes>
          <Footer />
        </div>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;