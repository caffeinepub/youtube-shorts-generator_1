import { Switch } from "@/components/ui/switch";
import { Check } from "lucide-react";
import { useState } from "react";
import type { ShortCard } from "../data/fakeData";
import { CAPTION_COLORS, FONTS, RESULT_SHORTS } from "../data/fakeData";

interface CaptionPanelProps {
  selectedShort?: ShortCard;
  onShortSelect?: (short: ShortCard) => void;
}

const STYLES = ["Bold", "Trendy", "Glow"];
const POSITIONS = ["Top", "Middle", "Bottom"];

export function CaptionPanel({
  selectedShort,
  onShortSelect,
}: CaptionPanelProps) {
  const [selectedStyle, setSelectedStyle] = useState("Bold");
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedColor, setSelectedColor] = useState(CAPTION_COLORS[0].id);
  const [selectedPosition, setSelectedPosition] = useState("Bottom");
  const [boldEnabled, setBoldEnabled] = useState(true);
  const [animatedEnabled, setAnimatedEnabled] = useState(false);
  const currentShort = selectedShort || RESULT_SHORTS[0];

  const currentColorObj = CAPTION_COLORS.find((c) => c.id === selectedColor);

  return (
    <aside
      className="w-full lg:w-[280px] shrink-0 flex flex-col gap-0 overflow-y-auto"
      style={{ maxHeight: "calc(100vh - 56px)" }}
    >
      <div
        className="sgen-card p-4 sticky top-0 z-10"
        style={{ background: "oklch(0.17 0.025 265)" }}
      >
        <h3
          className="text-[13px] font-bold uppercase tracking-wider"
          style={{ color: "oklch(0.62 0.08 270)" }}
        >
          Caption Customization
        </h3>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Clip selector */}
        <div>
          <p
            className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            Select Clip
          </p>
          <div className="relative">
            <select
              className="w-full px-3 py-2 rounded-lg text-[13px] appearance-none cursor-pointer transition-all duration-150"
              style={{
                background: "oklch(0.2 0.03 265)",
                border: "1px solid oklch(0.3 0.045 264)",
                color: "oklch(0.85 0.015 265)",
                outline: "none",
              }}
              value={currentShort.id}
              onChange={(e) => {
                const found = RESULT_SHORTS.find(
                  (s) => s.id === e.target.value,
                );
                if (found) onShortSelect?.(found);
              }}
              data-ocid="caption.clip.select"
            >
              {RESULT_SHORTS.map((s, i) => (
                <option
                  key={s.id}
                  value={s.id}
                  style={{ background: "oklch(0.18 0.025 265)" }}
                >
                  Short {i + 1}: {s.title.split(":")[1]?.trim()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Caption preview */}
        <div>
          <p
            className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            Caption Preview
          </p>
          <div
            className="rounded-xl p-3 font-mono text-[12px] leading-relaxed min-h-[80px]"
            style={{
              background: "oklch(0.14 0.02 265)",
              border: "1px solid oklch(0.25 0.035 264)",
              color: currentColorObj?.value || "#fff",
            }}
          >
            {currentShort.captionPreview}
          </div>
        </div>

        {/* Style pills */}
        <div>
          <p
            className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            Caption Style
          </p>
          <div className="flex gap-2">
            {STYLES.map((s) => (
              <button
                type="button"
                key={s}
                className="flex-1 py-1.5 rounded-lg text-[12px] font-semibold transition-all duration-150 active:scale-95"
                style={{
                  background:
                    selectedStyle === s
                      ? "oklch(0.22 0.06 275)"
                      : "oklch(0.2 0.03 265)",
                  color:
                    selectedStyle === s
                      ? "oklch(0.72 0.2 278)"
                      : "oklch(0.55 0.025 265)",
                  border:
                    selectedStyle === s
                      ? "1px solid oklch(0.38 0.12 278)"
                      : "1px solid oklch(0.28 0.04 264)",
                }}
                onClick={() => setSelectedStyle(s)}
                data-ocid={`caption.style_${s.toLowerCase()}.toggle`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Font selector */}
        <div>
          <p
            className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            Font
          </p>
          <select
            className="w-full px-3 py-2 rounded-lg text-[13px] appearance-none cursor-pointer"
            style={{
              background: "oklch(0.2 0.03 265)",
              border: "1px solid oklch(0.3 0.045 264)",
              color: "oklch(0.85 0.015 265)",
              outline: "none",
            }}
            value={selectedFont}
            onChange={(e) => setSelectedFont(e.target.value)}
            data-ocid="caption.font.select"
          >
            {FONTS.map((f) => (
              <option
                key={f}
                value={f}
                style={{ background: "oklch(0.18 0.025 265)" }}
              >
                {f}
              </option>
            ))}
          </select>
        </div>

        {/* Color picker */}
        <div>
          <p
            className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            Text Color
          </p>
          <div className="flex gap-2 flex-wrap">
            {CAPTION_COLORS.map((c) => (
              <button
                type="button"
                key={c.id}
                className="w-8 h-8 rounded-lg transition-all duration-150 active:scale-90 flex items-center justify-center"
                style={{
                  background: c.value,
                  outline:
                    selectedColor === c.id
                      ? "2px solid oklch(0.72 0.2 278)"
                      : "2px solid transparent",
                  outlineOffset: "2px",
                }}
                onClick={() => setSelectedColor(c.id)}
                data-ocid={`caption.color_${c.id}.toggle`}
                title={c.label}
              >
                {selectedColor === c.id && (
                  <Check
                    className="w-3.5 h-3.5"
                    style={{
                      color:
                        c.id === "white" || c.id === "yellow"
                          ? "black"
                          : "white",
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Position control */}
        <div>
          <p
            className="block text-[11px] font-semibold uppercase tracking-wider mb-2"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            Caption Position
          </p>
          <div className="flex gap-2">
            {POSITIONS.map((p) => (
              <button
                type="button"
                key={p}
                className="flex-1 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150 active:scale-95"
                style={{
                  background:
                    selectedPosition === p
                      ? "oklch(0.22 0.06 275)"
                      : "oklch(0.2 0.03 265)",
                  color:
                    selectedPosition === p
                      ? "oklch(0.72 0.2 278)"
                      : "oklch(0.55 0.025 265)",
                  border:
                    selectedPosition === p
                      ? "1px solid oklch(0.38 0.12 278)"
                      : "1px solid oklch(0.28 0.04 264)",
                }}
                onClick={() => setSelectedPosition(p)}
                data-ocid={`caption.position_${p.toLowerCase()}.toggle`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <p
                className="text-[12px] font-medium"
                style={{ color: "oklch(0.78 0.02 265)" }}
              >
                Bold Text
              </p>
              <p
                className="text-[10px] mt-0.5"
                style={{ color: "oklch(0.45 0.025 265)" }}
              >
                Heavy weight captions
              </p>
            </div>
            <Switch
              checked={boldEnabled}
              onCheckedChange={setBoldEnabled}
              data-ocid="caption.bold.switch"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p
                className="text-[12px] font-medium"
                style={{ color: "oklch(0.78 0.02 265)" }}
              >
                Animated Text
              </p>
              <p
                className="text-[10px] mt-0.5"
                style={{ color: "oklch(0.45 0.025 265)" }}
              >
                Word-by-word reveal
              </p>
            </div>
            <Switch
              checked={animatedEnabled}
              onCheckedChange={setAnimatedEnabled}
              data-ocid="caption.animated.switch"
            />
          </div>
        </div>

        {/* Apply button */}
        <button
          type="button"
          className="w-full py-2.5 rounded-xl text-[13px] font-bold transition-all duration-200 purple-glow-btn hover:brightness-110 active:scale-95"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.48 0.24 280), oklch(0.55 0.26 275))",
            color: "white",
          }}
          data-ocid="caption.apply.primary_button"
        >
          Apply Changes
        </button>
      </div>
    </aside>
  );
}
