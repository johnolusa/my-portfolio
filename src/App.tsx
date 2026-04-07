/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { CustomCursor } from "./components/CustomCursor";
import { Background } from "./components/Background";
import { SmoothScroll } from "./components/SmoothScroll";
import { ScrollToTop } from "./components/ScrollToTop";

const CaseStudy = lazy(() => import("./pages/CaseStudy").then(module => ({ default: module.CaseStudy })));

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <ScrollToTop />
        <div className="min-h-screen bg-transparent text-white font-sans selection:bg-white/20">
          <Background />
          <CustomCursor />
          <Navbar />
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#050505]"><div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" /></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/case-study/:slug" element={<CaseStudy />} />
            </Routes>
          </Suspense>
        </div>
      </SmoothScroll>
    </BrowserRouter>
  );
}
