import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { PROCESSING_STEPS } from "../data/fakeData";

interface ProcessingScreenProps {
  videoUrl: string;
  onComplete: () => void;
}

const STEP_DURATIONS = [1200, 1500, 1800, 1400, 1600, 1000]; // ms per step

export function ProcessingScreen({
  videoUrl,
  onComplete,
}: ProcessingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const displayUrl =
    videoUrl.length > 40 ? `${videoUrl.slice(0, 37)}...` : videoUrl;

  useEffect(() => {
    let cancelled = false;
    let elapsed = 0;
    const totalTime = STEP_DURATIONS.reduce((a, b) => a + b, 0);

    const advanceStep = (stepIndex: number) => {
      if (cancelled || stepIndex >= PROCESSING_STEPS.length) {
        if (!cancelled) setTimeout(onComplete, 400);
        return;
      }

      setCurrentStep(stepIndex);
      const duration = STEP_DURATIONS[stepIndex];

      // Smooth progress tick within step
      const startProgress = (elapsed / totalTime) * 100;
      const endProgress = ((elapsed + duration) / totalTime) * 100;
      const startTime = Date.now();

      const tick = () => {
        if (cancelled) return;
        const now = Date.now();
        const pct = Math.min((now - startTime) / duration, 1);
        const current = startProgress + (endProgress - startProgress) * pct;
        setProgress(Math.round(current));
        if (pct < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);

      setTimeout(() => {
        if (cancelled) return;
        elapsed += duration;
        setCompletedSteps((prev) => [...prev, stepIndex]);
        advanceStep(stepIndex + 1);
      }, duration);
    };

    advanceStep(0);
    return () => {
      cancelled = true;
    };
  }, [onComplete]);

  return (
    <div className="flex-1 overflow-y-auto flex items-center justify-center p-5">
      <div className="w-full max-w-lg animate-scale-in">
        {/* Main processing card */}
        <div className="sgen-card-elevated p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "oklch(0.52 0.25 280)" }}
              />
              <span
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "oklch(0.52 0.25 280)" }}
              >
                Live Processing
              </span>
            </div>
            <h2
              className="text-[20px] font-bold"
              style={{ color: "oklch(0.93 0.015 265)" }}
            >
              Processing Your Video
            </h2>
            <p
              className="text-[13px] mt-1.5"
              style={{ color: "oklch(0.55 0.025 265)" }}
            >
              Generating Shorts from &ldquo;{displayUrl}&rdquo; &ndash;{" "}
              <span
                className="font-semibold"
                style={{ color: "oklch(0.72 0.2 278)" }}
              >
                {progress}% Complete
              </span>
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ background: "oklch(0.22 0.03 265)" }}
            >
              <div
                className="h-full rounded-full relative transition-all duration-200"
                style={{
                  width: `${progress}%`,
                  background:
                    "linear-gradient(90deg, oklch(0.48 0.24 280), oklch(0.62 0.26 275))",
                }}
              >
                {/* Glowing leading edge */}
                <div
                  className="absolute right-0 top-0 bottom-0 w-6 rounded-full animate-progress-glow"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.72 0.26 275 / 0.8))",
                    filter: "blur(2px)",
                  }}
                />
              </div>
            </div>
            <div className="flex justify-between mt-1.5">
              <span
                className="text-[11px]"
                style={{ color: "oklch(0.42 0.025 265)" }}
              >
                {progress}%
              </span>
              <span
                className="text-[11px]"
                style={{ color: "oklch(0.42 0.025 265)" }}
              >
                ~{Math.ceil((100 - progress) / 12)}s remaining
              </span>
            </div>
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-3">
            {PROCESSING_STEPS.map((step, i) => {
              const isDone = completedSteps.includes(i);
              const isCurrent = currentStep === i && !isDone;

              return (
                <div key={step} className="flex items-center gap-3">
                  {/* Step indicator */}
                  <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                    {isDone ? (
                      <CheckCircle2
                        className="w-5 h-5 animate-fade-in"
                        style={{ color: "oklch(0.52 0.25 280)" }}
                      />
                    ) : isCurrent ? (
                      <div
                        className="w-3 h-3 rounded-full animate-pulse-dot"
                        style={{ background: "oklch(0.58 0.26 278)" }}
                      />
                    ) : (
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ background: "oklch(0.28 0.04 264)" }}
                      />
                    )}
                  </div>

                  {/* Step label + number */}
                  <div className="flex-1 flex items-center gap-2">
                    <span
                      className="text-[13px] font-medium transition-all duration-300"
                      style={{
                        color: isDone
                          ? "oklch(0.72 0.2 278)"
                          : isCurrent
                            ? "oklch(0.91 0.015 265)"
                            : "oklch(0.42 0.025 265)",
                      }}
                    >
                      {step}
                    </span>
                    {isCurrent && (
                      <span
                        className="text-[10px] font-medium animate-pulse"
                        style={{ color: "oklch(0.62 0.15 275)" }}
                      >
                        processing...
                      </span>
                    )}
                    {isDone && (
                      <span
                        className="text-[10px] font-medium animate-fade-in"
                        style={{ color: "oklch(0.52 0.1 275)" }}
                      >
                        done
                      </span>
                    )}
                  </div>

                  {/* Step number */}
                  <span
                    className="text-[11px] font-mono"
                    style={{ color: "oklch(0.35 0.025 265)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tip */}
        <div className="mt-4 text-center">
          <p className="text-[12px]" style={{ color: "oklch(0.38 0.025 265)" }}>
            AI is analyzing your content to find the best viral moments
          </p>
        </div>
      </div>
    </div>
  );
}
