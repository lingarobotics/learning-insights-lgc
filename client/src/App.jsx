import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import DimensionsPage from "./pages/DimensionsPage";
import DimensionPage from "./pages/DimensionPage";
import InsightsPage from "./pages/InsightsPage";
import WhyThisExists from "./pages/WhyThisExists";
import HowToUseInsights from "./pages/HowToUseInsights";

import EngineeringCursor from "./components/EngineeringCursor";
import { dismissSplash, waitForStartup } from "./startup";

import "./index.css";

function App() {
  useEffect(() => {
    waitForStartup().then(dismissSplash);
  }, []);

  return (
    <BrowserRouter>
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

      <EngineeringCursor />
    </BrowserRouter>
  );
}

export default App;
