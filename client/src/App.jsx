import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import DimensionsPage from "./pages/DimensionsPage";
import DimensionPage from "./pages/DimensionPage";
import InsightsPage from "./pages/InsightsPage";
import WhyThisExists from "./pages/WhyThisExists";
import HowToUseInsights from "./pages/HowToUseInsights";

import EngineeringCursor from "./components/EngineeringCursor";
import { reportAppMounted } from "./startup";

import "./index.css";

function AppRoutes() {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="lwl-route">
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* DIMENSIONS EXPLORER */}
        <Route
          path="/dimensions"
          element={<DimensionsPage />}
        />

        {/* SINGLE DIMENSION */}
        <Route
          path="/dimension/:name"
          element={<DimensionPage />}
        />

        {/* DIMENSION INSIGHTS */}
        <Route
          path="/dimension/:name/insights"
          element={<InsightsPage />}
        />

        {/* WHY THIS EXISTS */}
        <Route
          path="/why-this-exists"
          element={<WhyThisExists />}
        />

        {/* HOW TO USE INSIGHTS */}
        <Route
          path="/how-to-use-insights"
          element={<HowToUseInsights />}
        />

      </Routes>
    </div>
  );
}

function App() {
  useEffect(() => {
    reportAppMounted();
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes />
      <EngineeringCursor />
    </BrowserRouter>
  );
}

export default App;
