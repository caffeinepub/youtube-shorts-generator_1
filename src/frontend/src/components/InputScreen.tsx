import { ChevronRight, Link2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { CONTENT_STYLES } from "../data/fakeData";

interface InputScreenProps {
  onGenerate: (url: string) => void;
}

interface BatchEntry {
  id: string;
  url: string;
}

const DURATIONS = ["15s", "30s", "60s"];

let batchIdCounter = 0;
const newBatchId = () => `b${++batchIdCounter}`;

export function InputScreen({ onGenerate }: InputScreenProps) {
  const [url, setUrl] = useState("https://youtube.com/watch?v=dQw4w9WgXcQ");
  const [duration, setDuration] = useState("30s");
  const [style, setStyle] = useState("motivational");
  const [batchEntries, setBatchEntries] = useState<BatchEntry[]>([]);

  const addBatchUrl = () =>
    setBatchEntries((prev) => [...prev, { id: newBatchId(), url: "" }]);
  const removeBatchUrl = (id: string) =>
    setBatchEntries((prev) => prev.filter((e) => e.id !== id));
  const updateBatchUrl = (id: string, val: string) =>
    setBatchEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, url: val } : e)),
    );

  const handleGenerate = () => {
    if (url.trim()) onGenerate(url.trim());
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-5 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-[11px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded"
              style={{
                background: "oklch(0.22 0.06 275)",
                color: "oklch(0.72 0.2 278)",
              }}
            >
              AI-Powered
            </span>
          </div>
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ color: "oklch(0.93 0.015 265)" }}
          >
            Video Processing
          </h1>
          <p
            className="text-[13px] mt-1"
            style={{ color: "oklch(0.55 0.025 265)" }}
          >
            Paste a YouTube link to generate viral-ready Shorts automatically
          </p>
        </div>

        {/* Main URL input */}
        <div
          className="sgen-card p-5 mb-5 animate-fade-up"
          style={{ animationDelay: "0.05s" }}
        >
          <p
            className="block text-[12px] font-semibold mb-2.5 uppercase tracking-wider"
            style={{ color: "oklch(0.55 0.025 265)" }}
          >
            YouTube Video URL
          </p>
          <div className="relative">
            <Link2
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: "oklch(0.52 0.25 280)" }}
            />
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube video link..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-[14px] font-medium transition-all duration-200 input-purple-focus"
              style={{
                background: "oklch(0.14 0.022 265)",
                border: "1px solid oklch(0.28 0.04 264)",
                color: "oklch(0.91 0.015 265)",
                outline: "none",
              }}
              data-ocid="input.url.input"
            />
          </div>
        </div>

        {/* Duration + Style selectors */}
        <div
          className="sgen-card p-5 mb-5 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          {/* Duration */}
          <div className="mb-5">
            <p
              className="block text-[12px] font-semibold mb-3 uppercase tracking-wider"
              style={{ color: "oklch(0.55 0.025 265)" }}
            >
              Short Duration
            </p>
            <div className="flex gap-2">
              {DURATIONS.map((d) => (
                <button
                  type="button"
                  key={d}
                  className="flex-1 py-2 rounded-lg text-[13px] font-semibold transition-all duration-150 active:scale-95"
                  style={{
                    background:
                      duration === d
                        ? "linear-gradient(135deg, oklch(0.48 0.24 280), oklch(0.55 0.26 275))"
                        : "oklch(0.2 0.03 265)",
                    color: duration === d ? "white" : "oklch(0.62 0.03 265)",
                    border:
                      duration === d
                        ? "1px solid oklch(0.45 0.2 278)"
                        : "1px solid oklch(0.28 0.04 264)",
                    boxShadow:
                      duration === d
                        ? "0 0 12px oklch(0.52 0.25 280 / 0.3)"
                        : "none",
                  }}
                  onClick={() => setDuration(d)}
                  data-ocid={`input.duration_${d}.toggle`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Content Style */}
          <div>
            <p
              className="block text-[12px] font-semibold mb-3 uppercase tracking-wider"
              style={{ color: "oklch(0.55 0.025 265)" }}
            >
              Content Style
            </p>
            <div className="grid grid-cols-3 gap-2">
              {CONTENT_STYLES.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  className="flex flex-col items-center gap-1 py-3 rounded-xl text-[12px] font-medium transition-all duration-150 active:scale-95"
                  style={{
                    background:
                      style === s.id
                        ? "oklch(0.22 0.06 275)"
                        : "oklch(0.17 0.025 265)",
                    color:
                      style === s.id
                        ? "oklch(0.72 0.2 278)"
                        : "oklch(0.62 0.03 265)",
                    border:
                      style === s.id
                        ? "1px solid oklch(0.38 0.12 278)"
                        : "1px solid oklch(0.25 0.035 264)",
                  }}
                  onClick={() => setStyle(s.id)}
                  data-ocid={`input.style_${s.id}.toggle`}
                >
                  <span className="text-xl">{s.emoji}</span>
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Batch processing */}
        <div
          className="sgen-card p-5 mb-6 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p
                className="text-[13px] font-semibold"
                style={{ color: "oklch(0.78 0.02 265)" }}
              >
                Add Multiple URLs
              </p>
              <p
                className="text-[11px] mt-0.5"
                style={{ color: "oklch(0.48 0.025 265)" }}
              >
                Batch process up to 5 videos at once
              </p>
            </div>
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150 hover:brightness-110 active:scale-95"
              style={{
                background: "oklch(0.22 0.035 264)",
                color: "oklch(0.62 0.08 270)",
                border: "1px solid oklch(0.3 0.05 268)",
              }}
              onClick={addBatchUrl}
              data-ocid="input.batch_add.button"
            >
              <Plus className="w-3.5 h-3.5" />
              Add URL
            </button>
          </div>

          {batchEntries.length === 0 && (
            <div
              className="border-2 border-dashed rounded-xl py-6 flex flex-col items-center gap-2"
              style={{ borderColor: "oklch(0.28 0.04 264)" }}
            >
              <Link2
                className="w-5 h-5"
                style={{ color: "oklch(0.38 0.025 265)" }}
              />
              <p
                className="text-[12px]"
                style={{ color: "oklch(0.42 0.025 265)" }}
              >
                Click &ldquo;Add URL&rdquo; to add more videos
              </p>
            </div>
          )}

          {batchEntries.map((entry, i) => (
            <div key={entry.id} className="flex gap-2 mb-2">
              <input
                type="url"
                value={entry.url}
                onChange={(e) => updateBatchUrl(entry.id, e.target.value)}
                placeholder={`YouTube URL ${i + 2}...`}
                className="flex-1 px-3 py-2 rounded-lg text-[13px] transition-all duration-200 input-purple-focus"
                style={{
                  background: "oklch(0.14 0.022 265)",
                  border: "1px solid oklch(0.28 0.04 264)",
                  color: "oklch(0.91 0.015 265)",
                  outline: "none",
                }}
                data-ocid={`input.batch_url_${i + 2}.input`}
              />
              <button
                type="button"
                className="px-2.5 py-2 rounded-lg transition-all duration-150 hover:bg-red-500/10"
                style={{ color: "oklch(0.62 0.22 25)" }}
                onClick={() => removeBatchUrl(entry.id)}
                data-ocid={`input.batch_remove_${i + 2}.button`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Generate CTA */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-[15px] font-bold transition-all duration-200 purple-glow-btn hover:scale-[1.01] active:scale-[0.99] animate-fade-up"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.48 0.24 280), oklch(0.55 0.26 275))",
            color: "white",
            animationDelay: "0.2s",
          }}
          onClick={handleGenerate}
          data-ocid="input.generate.primary_button"
        >
          <Sparkles className="w-5 h-5" />
          Generate Shorts
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Settings summary */}
        <div
          className="mt-4 flex items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          <span
            className="text-[12px]"
            style={{ color: "oklch(0.42 0.025 265)" }}
          >
            Duration:{" "}
            <strong style={{ color: "oklch(0.62 0.08 270)" }}>
              {duration}
            </strong>
          </span>
          <span style={{ color: "oklch(0.32 0.025 265)" }}>•</span>
          <span
            className="text-[12px]"
            style={{ color: "oklch(0.42 0.025 265)" }}
          >
            Style:{" "}
            <strong style={{ color: "oklch(0.62 0.08 270)" }}>
              {CONTENT_STYLES.find((s) => s.id === style)?.label}
            </strong>
          </span>
          <span style={{ color: "oklch(0.32 0.025 265)" }}>•</span>
          <span
            className="text-[12px]"
            style={{ color: "oklch(0.42 0.025 265)" }}
          >
            {1 + batchEntries.length} video
            {batchEntries.length > 0 ? "s" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
