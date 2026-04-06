import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Eye,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { ShortCard } from "../data/fakeData";
import {
  CAPTION_VARIATIONS,
  EDITING_VARIATIONS,
  HOOK_VARIATIONS,
  RESULT_SHORTS,
  VOICEOVER_VARIATIONS,
} from "../data/fakeData";
import { CaptionPanel } from "./CaptionPanel";
import { PreviewModal } from "./PreviewModal";

interface ShortCardProps {
  short: ShortCard;
  index: number;
  onPreview: (short: ShortCard) => void;
}

function ResultCard({ short, index, onPreview }: ShortCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState(0);

  return (
    <div
      className="sgen-card card-hover flex flex-col overflow-hidden"
      data-ocid={`results.item.${index}`}
    >
      {/* Thumbnail */}
      <div className="relative" style={{ aspectRatio: "16/9" }}>
        <img
          src={short.thumbnail}
          alt={short.title}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6) 100%)",
          }}
        />
        {/* Duration pill */}
        <span
          className="absolute bottom-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-md"
          style={{
            background: "rgba(0,0,0,0.7)",
            color: "white",
            backdropFilter: "blur(4px)",
          }}
        >
          {short.duration}
        </span>
        {/* Viral score */}
        <span className="absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded-full viral-score">
          🔥 {short.viralScore}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <p
            className="text-[13px] font-semibold leading-snug"
            style={{ color: "oklch(0.9 0.015 265)" }}
          >
            {short.title}
          </p>
          <div className="flex items-center gap-2 mt-1.5">
            <span
              className="text-[11px]"
              style={{ color: "oklch(0.48 0.025 265)" }}
            >
              <Eye className="w-3 h-3 inline mr-1" />
              {short.viewEstimate} views est.
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            className="flex-1 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150 hover:brightness-110 active:scale-95"
            style={{
              background: "oklch(0.22 0.04 265)",
              color: "oklch(0.72 0.08 270)",
              border: "1px solid oklch(0.3 0.05 264)",
            }}
            onClick={() => onPreview(short)}
            data-ocid={`results.preview_${index}.button`}
          >
            Preview
          </button>
          <button
            type="button"
            className="flex-1 py-1.5 rounded-lg text-[12px] font-bold transition-all duration-150 purple-glow-btn hover:brightness-110 active:scale-95"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.48 0.24 280), oklch(0.55 0.26 275))",
              color: "white",
            }}
            onClick={() => toast.success(`Exporting ${short.title}...`)}
            data-ocid={`results.export_${index}.button`}
          >
            Export
          </button>
        </div>

        {/* Download link */}
        <button
          type="button"
          className="flex items-center gap-1.5 text-[11px] transition-colors duration-150 hover:opacity-80 self-start"
          style={{ color: "oklch(0.52 0.12 278)" }}
          onClick={() => toast.success(`Downloading ${short.title}...`)}
          data-ocid={`results.download_${index}.button`}
        >
          <Download className="w-3 h-3" />
          Download MP4
        </button>

        {/* Expandable advanced info */}
        <button
          type="button"
          className="flex items-center gap-1.5 text-[11px] transition-all duration-150 hover:opacity-80"
          style={{ color: "oklch(0.48 0.025 265)" }}
          onClick={() => setExpanded(!expanded)}
          data-ocid={`results.expand_${index}.button`}
        >
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
          {expanded ? "Hide details" : "Show AI details"}
        </button>

        {expanded && (
          <div
            className="rounded-xl p-3 flex flex-col gap-3 animate-fade-up"
            style={{
              background: "oklch(0.14 0.022 265)",
              border: "1px solid oklch(0.25 0.035 264)",
            }}
          >
            {/* Title options */}
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "oklch(0.45 0.025 265)" }}
              >
                AI Title Suggestions
              </p>
              {short.titleOptions.map((t, i) => (
                <button
                  type="button"
                  key={t}
                  className="w-full text-left flex items-start gap-2 py-1.5 px-2 rounded-lg mb-1 transition-all duration-150 hover:bg-white/5 group"
                  onClick={() => {
                    setSelectedTitle(i);
                    toast.success("Title copied!");
                  }}
                  data-ocid={`results.title_option_${index}_${i + 1}.button`}
                >
                  <span
                    className="text-[11px] font-medium leading-snug"
                    style={{
                      color:
                        selectedTitle === i
                          ? "oklch(0.72 0.2 278)"
                          : "oklch(0.62 0.03 265)",
                    }}
                  >
                    {t}
                  </span>
                  <Copy
                    className="w-3 h-3 shrink-0 mt-0.5 opacity-0 group-hover:opacity-60 transition-opacity"
                    style={{ color: "oklch(0.55 0.025 265)" }}
                  />
                </button>
              ))}
            </div>

            {/* Hashtags */}
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "oklch(0.45 0.025 265)" }}
              >
                Hashtags
              </p>
              <div className="flex flex-wrap gap-1">
                {short.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.22 0.04 268)",
                      color: "oklch(0.62 0.12 272)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "oklch(0.45 0.025 265)" }}
              >
                AI Description
              </p>
              <p
                className="text-[11px] leading-relaxed"
                style={{ color: "oklch(0.55 0.025 265)" }}
              >
                {short.description}
              </p>
            </div>

            {/* AI Thumbnail preview */}
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "oklch(0.45 0.025 265)" }}
              >
                AI Thumbnail
              </p>
              <div
                className="relative rounded-lg overflow-hidden"
                style={{ aspectRatio: "16/9" }}
              >
                <img
                  src={short.thumbnail}
                  alt="AI Thumbnail"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex items-end p-2"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
                  }}
                >
                  <p className="text-[10px] font-bold text-white leading-tight line-clamp-2">
                    {short.titleOptions[selectedTitle]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface VariationCardProps {
  label: string;
  description: string;
  isSelected: boolean;
  onClick: () => void;
  ocid: string;
}

function VariationCard({
  label,
  description,
  isSelected,
  onClick,
  ocid,
}: VariationCardProps) {
  return (
    <button
      type="button"
      className="w-full text-left p-3 rounded-xl transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
      style={{
        background: isSelected ? "oklch(0.22 0.06 275)" : "oklch(0.2 0.03 265)",
        border: isSelected
          ? "1px solid oklch(0.38 0.12 278)"
          : "1px solid oklch(0.28 0.04 264)",
      }}
      onClick={onClick}
      data-ocid={ocid}
    >
      <p
        className="text-[12px] font-semibold"
        style={{
          color: isSelected ? "oklch(0.72 0.2 278)" : "oklch(0.78 0.02 265)",
        }}
      >
        {label}
      </p>
      <p
        className="text-[11px] mt-0.5"
        style={{ color: "oklch(0.48 0.025 265)" }}
      >
        {description}
      </p>
    </button>
  );
}

export function ResultsScreen() {
  const [previewShort, setPreviewShort] = useState<ShortCard | null>(null);
  const [selectedShort, setSelectedShort] = useState<ShortCard>(
    RESULT_SHORTS[0],
  );
  const [selectedCaption, setSelectedCaption] = useState("cv1");
  const [selectedHook, setSelectedHook] = useState("hv1");
  const [selectedVoiceover, setSelectedVoiceover] = useState("vv1");
  const [selectedEditing, setSelectedEditing] = useState("ev1");

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Main results area */}
      <ScrollArea className="flex-1">
        <div className="p-5 flex flex-col gap-5">
          {/* Header */}
          <div className="flex items-center justify-between animate-fade-up">
            <div>
              <h2
                className="text-[18px] font-bold"
                style={{ color: "oklch(0.93 0.015 265)" }}
              >
                Generated Shorts
              </h2>
              <p
                className="text-[13px] mt-0.5"
                style={{ color: "oklch(0.55 0.025 265)" }}
              >
                4 shorts generated from your video
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{
                  background: "oklch(0.22 0.06 155)",
                  color: "oklch(0.72 0.17 155)",
                  border: "1px solid oklch(0.35 0.1 155)",
                }}
              >
                4 Shorts
              </span>
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150 hover:brightness-110"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.48 0.24 280), oklch(0.55 0.26 275))",
                  color: "white",
                }}
                onClick={() =>
                  toast.success("Exporting all to YouTube Shorts...")
                }
                data-ocid="results.export_all.primary_button"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Export to YouTube
              </button>
            </div>
          </div>

          {/* Results grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-up"
            style={{ animationDelay: "0.05s" }}
            data-ocid="results.list"
          >
            {RESULT_SHORTS.map((short, i) => (
              <ResultCard
                key={short.id}
                short={short}
                index={i + 1}
                onPreview={setPreviewShort}
              />
            ))}
          </div>

          {/* Variations panel */}
          <div
            className="sgen-card p-4 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <h3
              className="text-[14px] font-bold mb-3"
              style={{ color: "oklch(0.85 0.015 265)" }}
            >
              Variations
            </h3>
            <Tabs defaultValue="caption">
              <TabsList
                className="mb-4"
                style={{ background: "oklch(0.17 0.025 265)" }}
              >
                <TabsTrigger
                  value="caption"
                  data-ocid="results.caption_tab.tab"
                >
                  Caption Style
                </TabsTrigger>
                <TabsTrigger value="hook" data-ocid="results.hook_tab.tab">
                  Hook
                </TabsTrigger>
                <TabsTrigger
                  value="voiceover"
                  data-ocid="results.voiceover_tab.tab"
                >
                  Voiceover
                </TabsTrigger>
                <TabsTrigger
                  value="editing"
                  data-ocid="results.editing_tab.tab"
                >
                  Editing Style
                </TabsTrigger>
              </TabsList>

              <TabsContent value="caption">
                <div className="grid grid-cols-2 gap-2">
                  {CAPTION_VARIATIONS.map((v) => (
                    <VariationCard
                      key={v.id}
                      label={v.label}
                      description={v.description}
                      isSelected={selectedCaption === v.id}
                      onClick={() => setSelectedCaption(v.id)}
                      ocid={`results.caption_${v.id}.toggle`}
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="hook">
                <div className="grid grid-cols-2 gap-2">
                  {HOOK_VARIATIONS.map((v) => (
                    <VariationCard
                      key={v.id}
                      label={v.label}
                      description={v.description}
                      isSelected={selectedHook === v.id}
                      onClick={() => setSelectedHook(v.id)}
                      ocid={`results.hook_${v.id}.toggle`}
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="voiceover">
                <div className="grid grid-cols-2 gap-2">
                  {VOICEOVER_VARIATIONS.map((v) => (
                    <VariationCard
                      key={v.id}
                      label={v.label}
                      description={v.description}
                      isSelected={selectedVoiceover === v.id}
                      onClick={() => setSelectedVoiceover(v.id)}
                      ocid={`results.voiceover_${v.id}.toggle`}
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="editing">
                <div className="grid grid-cols-2 gap-2">
                  {EDITING_VARIATIONS.map((v) => (
                    <VariationCard
                      key={v.id}
                      label={v.label}
                      description={v.description}
                      isSelected={selectedEditing === v.id}
                      onClick={() => setSelectedEditing(v.id)}
                      ocid={`results.editing_${v.id}.toggle`}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </ScrollArea>

      {/* Caption customization panel */}
      <div
        className="hidden xl:block border-l"
        style={{ borderColor: "oklch(0.25 0.035 264)" }}
      >
        <CaptionPanel
          selectedShort={selectedShort}
          onShortSelect={setSelectedShort}
        />
      </div>

      {/* Preview modal */}
      <PreviewModal
        short={previewShort}
        onClose={() => setPreviewShort(null)}
      />
    </div>
  );
}
