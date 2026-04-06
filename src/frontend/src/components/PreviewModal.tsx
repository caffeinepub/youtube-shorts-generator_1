import { Maximize2, Pause, Play, Volume2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ShortCard } from "../data/fakeData";

interface PreviewModalProps {
  short: ShortCard | null;
  onClose: () => void;
}

export function PreviewModal({ short, onClose }: PreviewModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playTime, setPlayTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const MAX_TIME = 30;

  useEffect(() => {
    if (short) {
      setIsPlaying(false);
      setPlayTime(0);
    }
  }, [short]);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setPlayTime((t) => {
          if (t >= MAX_TIME) {
            setIsPlaying(false);
            return 0;
          }
          return t + 0.5;
        });
      }, 500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    if (short) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [short, onClose]);

  if (!short) return null;

  const pct = (playTime / MAX_TIME) * 100;
  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in p-0 border-0 m-0 w-full h-full max-w-none max-h-none"
      style={{
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(8px)",
      }}
      aria-label="Video preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      data-ocid="preview.modal"
    >
      <div className="relative animate-scale-in" style={{ width: "320px" }}>
        {/* Close button */}
        <button
          type="button"
          className="absolute -top-10 right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] transition-all hover:bg-white/10"
          style={{ color: "oklch(0.62 0.03 265)" }}
          onClick={onClose}
          data-ocid="preview.close_button"
        >
          <X className="w-4 h-4" />
          Close
        </button>

        {/* 9:16 player */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            aspectRatio: "9/16",
            background: "oklch(0.1 0.02 265)",
            border: "1px solid oklch(0.3 0.045 264)",
            boxShadow:
              "0 24px 80px rgba(0,0,0,0.7), 0 0 40px oklch(0.52 0.25 280 / 0.1)",
          }}
        >
          {/* Video thumbnail */}
          <img
            src={short.thumbnail}
            alt={short.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)",
            }}
          />

          {/* Caption overlay */}
          <div className="absolute bottom-24 left-0 right-0 px-4 text-center">
            <p className="text-[14px] font-bold leading-snug text-white drop-shadow-lg">
              {short.captionPreview.split("\n")[0]}
            </p>
          </div>

          {/* Play/pause tap zone */}
          <button
            type="button"
            className="absolute inset-0 flex items-center justify-center"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause" : "Play"}
            data-ocid="preview.play_pause.button"
          >
            {!isPlaying && (
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(4px)",
                }}
              >
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
            )}
          </button>

          {/* Controls bar */}
          <div
            className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-8"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
            }}
          >
            {/* Progress bar */}
            <div
              role="slider"
              aria-label="Playback position"
              aria-valuenow={Math.round(pct)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={0}
              className="h-1 rounded-full mb-2 cursor-pointer"
              style={{ background: "rgba(255,255,255,0.25)" }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const p = (e.clientX - rect.left) / rect.width;
                setPlayTime(p * MAX_TIME);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight")
                  setPlayTime((t) => Math.min(t + 2, MAX_TIME));
                if (e.key === "ArrowLeft")
                  setPlayTime((t) => Math.max(t - 2, 0));
              }}
            >
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${pct}%`,
                  background:
                    "linear-gradient(90deg, oklch(0.48 0.24 280), oklch(0.62 0.26 275))",
                }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="text-white/80 hover:text-white transition-colors"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>
                <Volume2 className="w-3.5 h-3.5 text-white/60" />
                <span className="text-[11px] font-mono text-white/70">
                  {formatTime(playTime)} / {formatTime(MAX_TIME)}
                </span>
              </div>
              <Maximize2 className="w-3.5 h-3.5 text-white/40" />
            </div>
          </div>

          {/* Viral score badge */}
          <div className="absolute top-3 right-3">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full viral-score">
              🔥 {short.viralScore}
            </span>
          </div>
        </div>

        {/* Info below player */}
        <div className="mt-3 text-center">
          <p
            className="text-[13px] font-semibold"
            style={{ color: "oklch(0.85 0.015 265)" }}
          >
            {short.title}
          </p>
          <p
            className="text-[12px] mt-0.5"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            {short.viewEstimate} views estimated
          </p>
        </div>
      </div>
    </dialog>
  );
}
