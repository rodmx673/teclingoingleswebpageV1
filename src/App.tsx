/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { OrbitalNavigator } from "./components/navigation/OrbitalNavigator";
import { StudentWorkspace } from "./components/modules/StudentWorkspace";
import { IntelligentCommandBar } from "./components/ui/IntelligentCommandBar";
import { TeacherDashboard } from "./components/modules/TeacherDashboard";
import { DirectorDashboard } from "./components/modules/DirectorDashboard";
import { AIPracticeTools } from "./components/modules/AIPracticeTools";
import { AcademicBI } from "./components/modules/AcademicBI";
import { AcademicCatalog } from "./components/modules/AcademicCatalog";
import { AccessControl } from "./components/modules/AccessControl";
import { AchievementWall } from "./components/modules/AchievementWall";
import { ToeflPartnershipSection } from "./components/ToeflPartnershipSection";
import { AILoader } from "./components/ui/AILoader";
import { CinematicFooter } from "./components/ui/motion-footer";
import { LittleTecWidget } from "./components/ui/LittleTecWidget";
import { ThreeBackground } from "./components/ui/ThreeBackground";
import { ActionHint } from "./components/ui/ActionHint";
import { AppProvider, useApp } from "./context/AppContext";
import { AnimatePresence, motion } from "framer-motion";
import { Home } from "lucide-react";

function MainAppContent() {
  const { currentView, setCurrentView, externalLoading, externalLoadingMessage } = useApp();
  const [loading, setLoading] = useState<boolean>(false);
  const [renderedView, setRenderedView] = useState<string>(currentView);

  // Trigger interactive high-tech AI transition screen on view change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setRenderedView(currentView);
      setLoading(false);
    }, 1100);

    return () => clearTimeout(timer);
  }, [currentView]);

  return (
    <main className="min-h-screen bg-transparent text-white relative">
      <ThreeBackground />
      <AnimatePresence mode="wait">
        {loading || externalLoading ? (
          <motion.div
            key="ai-transition-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
          >
            <div className="max-w-xs text-center space-y-2">
              <AILoader 
                isProcessing={true} 
                message={externalLoading ? externalLoadingMessage : "CONECTANDO NÚCLEO IA..."} 
                size="lg" 
                variant="tec-lime" 
              />
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest animate-pulse mt-3">
                {externalLoading ? "ESTABLECIENDO ENLACE SEGURO..." : "Calibrando módulo en Little Tec..."}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={renderedView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full"
          >
            {renderedView === 'landing' ? (
              <div className="min-h-screen flex flex-col bg-transparent">
                <Header />
                <div className="pt-6 shrink-0">
                  <IntelligentCommandBar />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <OrbitalNavigator />
                </div>
                <ToeflPartnershipSection />
                <CinematicFooter />
                <ActionHint />
              </div>
            ) : (
              <div className="min-h-screen bg-transparent">
                {renderedView === 'students' && <StudentWorkspace />}
                {renderedView === 'teachers' && <TeacherDashboard />}
                {renderedView === 'directors' && <DirectorDashboard />}
                {renderedView === 'ai-tools' && <AIPracticeTools />}
                {renderedView === 'bi' && <AcademicBI />}
                {renderedView === 'catalog' && <AcademicCatalog />}
                {renderedView === 'access' && <AccessControl />}
                {renderedView === 'achievements' && <AchievementWall />}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      
      {renderedView !== 'landing' && (
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-black/80 hover:bg-[#A8D301]/10 border border-zinc-900 hover:border-[#A8D301]/40 rounded-full text-zinc-400 hover:text-white transition-all text-xs font-black uppercase tracking-wider font-mono cursor-pointer backdrop-blur-md shadow-2xl group active:scale-95"
          onClick={() => setCurrentView('landing')}
        >
          <Home className="w-4 h-4 text-zinc-500 group-hover:text-[#A8D301] transition-colors" />
          <span className="group-hover:text-[#A8D301] transition-colors">Volver al Portal</span>
        </motion.button>
      )}

      <LittleTecWidget />
    </main>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
