import { Toaster } from "@/components/ui/sonner";
import { useCallback, useState } from "react";
import { InputScreen } from "./components/InputScreen";
import { ProcessingScreen } from "./components/ProcessingScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { Sidebar } from "./components/Sidebar";
import { TopNav } from "./components/TopNav";
import type { AppScreen } from "./data/fakeData";

export default function App() {
  const [screen, setScreen] = useState<AppScreen>("input");
  const [videoUrl, setVideoUrl] = useState("");
  const [activeHistoryId, setActiveHistoryId] = useState("h1");
  const [activeNav, setActiveNav] = useState("dashboard");

  const handleGenerate = useCallback((url: string) => {
    setVideoUrl(url);
    setScreen("processing");
  }, []);

  const handleProcessingComplete = useCallback(() => {
    setScreen("results");
  }, []);

  const handleNewProject = useCallback(() => {
    setScreen("input");
    setVideoUrl("");
  }, []);

  return (
    <div
      className="dark flex flex-col min-h-screen"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.11 0.025 265) 0%, oklch(0.135 0.03 268) 100%)",
      }}
    >
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.2 0.03 265)",
            border: "1px solid oklch(0.3 0.045 264)",
            color: "oklch(0.91 0.015 265)",
          },
        }}
      />

      {/* Top nav */}
      <TopNav activeTab={activeNav} onTabChange={setActiveNav} />

      {/* Body: sidebar + main */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          currentScreen={screen}
          onNewProject={handleNewProject}
          activeHistoryId={activeHistoryId}
          onSelectHistory={setActiveHistoryId}
        />

        {/* Main content */}
        <main
          className="flex flex-1 overflow-hidden"
          style={{ minHeight: "calc(100vh - 56px)" }}
        >
          {screen === "input" && (
            <div className="flex-1 flex animate-fade-up">
              <InputScreen onGenerate={handleGenerate} />
            </div>
          )}
          {screen === "processing" && (
            <div className="flex-1 flex animate-scale-in">
              <ProcessingScreen
                videoUrl={videoUrl}
                onComplete={handleProcessingComplete}
              />
            </div>
          )}
          {screen === "results" && (
            <div className="flex-1 flex overflow-hidden animate-fade-up">
              <ResultsScreen />
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer
        className="text-center py-3 text-[11px] border-t"
        style={{
          borderColor: "oklch(0.22 0.035 264)",
          color: "oklch(0.38 0.025 265)",
          background: "oklch(0.12 0.02 265)",
        }}
      >
        &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:opacity-80"
          style={{ color: "oklch(0.52 0.15 275)" }}
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
