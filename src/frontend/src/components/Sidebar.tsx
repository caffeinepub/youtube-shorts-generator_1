import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Clock, Plus, XCircle, Zap } from "lucide-react";
import type { AppScreen, HistoryItem } from "../data/fakeData";
import { HISTORY_ITEMS } from "../data/fakeData";

interface SidebarProps {
  currentScreen: AppScreen;
  onNewProject: () => void;
  activeHistoryId?: string;
  onSelectHistory?: (id: string) => void;
}

function StatusIcon({ status }: { status: HistoryItem["status"] }) {
  if (status === "completed")
    return (
      <CheckCircle2
        className="w-3 h-3"
        style={{ color: "oklch(0.72 0.17 155)" }}
      />
    );
  if (status === "processing")
    return (
      <Clock
        className="w-3 h-3 animate-pulse"
        style={{ color: "oklch(0.84 0.14 85)" }}
      />
    );
  return (
    <XCircle className="w-3 h-3" style={{ color: "oklch(0.62 0.22 25)" }} />
  );
}

function StatusLabel({ status }: { status: HistoryItem["status"] }) {
  const map = {
    completed: { label: "Done", className: "text-green-400" },
    processing: { label: "Processing", className: "text-amber-400" },
    failed: { label: "Failed", className: "text-red-400" },
  };
  const { label, className } = map[status];
  return (
    <span className={`text-[10px] font-medium ${className}`}>{label}</span>
  );
}

export function Sidebar({
  onNewProject,
  activeHistoryId,
  onSelectHistory,
}: SidebarProps) {
  return (
    <aside
      className="hidden lg:flex flex-col w-[260px] shrink-0 border-r"
      style={{
        background: "oklch(0.14 0.022 265)",
        borderColor: "oklch(0.25 0.035 264)",
        minHeight: "100vh",
      }}
    >
      {/* Brand */}
      <div
        className="flex items-center gap-2.5 px-5 py-5 border-b"
        style={{ borderColor: "oklch(0.25 0.035 264)" }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center purple-gradient">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <span className="text-[15px] font-bold tracking-tight purple-gradient-text">
            SGen
          </span>
          <span
            className="text-[11px] ml-1.5"
            style={{ color: "oklch(0.48 0.025 265)" }}
          >
            AI
          </span>
        </div>
      </div>

      {/* History section */}
      <div className="px-4 pt-5 pb-2 flex items-center justify-between">
        <span
          className="text-[11px] font-semibold uppercase tracking-widest"
          style={{ color: "oklch(0.48 0.025 265)" }}
        >
          Recent Projects
        </span>
        <span
          className="text-[10px] px-1.5 py-0.5 rounded"
          style={{
            background: "oklch(0.22 0.03 265)",
            color: "oklch(0.62 0.03 265)",
          }}
        >
          {HISTORY_ITEMS.length}
        </span>
      </div>

      <ScrollArea className="flex-1 px-2">
        <div className="flex flex-col gap-1 pb-4">
          {HISTORY_ITEMS.map((item) => {
            const isActive = activeHistoryId === item.id;
            return (
              <button
                type="button"
                key={item.id}
                className={`w-full text-left rounded-lg p-3 transition-all duration-150 group ${
                  isActive ? "ring-1" : "hover:bg-white/5"
                }`}
                style={{
                  background: isActive ? "oklch(0.22 0.04 268)" : undefined,
                  outline: isActive
                    ? "1px solid oklch(0.38 0.12 275)"
                    : "1px solid transparent",
                }}
                onClick={() => onSelectHistory?.(item.id)}
                data-ocid={`sidebar.item.${HISTORY_ITEMS.indexOf(item) + 1}`}
              >
                <div className="flex items-start gap-2.5">
                  {/* Mini thumbnail */}
                  <div
                    className="w-9 h-12 rounded shrink-0"
                    style={{ background: item.gradient }}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[12px] font-medium leading-tight truncate"
                      style={{
                        color: isActive
                          ? "oklch(0.91 0.015 265)"
                          : "oklch(0.78 0.02 265)",
                      }}
                    >
                      {item.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <StatusIcon status={item.status} />
                      <StatusLabel status={item.status} />
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span
                        className="text-[10px]"
                        style={{ color: "oklch(0.48 0.025 265)" }}
                      >
                        {item.date}
                      </span>
                      <span
                        className="text-[10px] font-mono"
                        style={{ color: "oklch(0.48 0.025 265)" }}
                      >
                        {item.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>

      {/* New project button */}
      <div
        className="p-4 border-t"
        style={{ borderColor: "oklch(0.25 0.035 264)" }}
      >
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 hover:brightness-110 active:scale-95"
          style={{
            background: "oklch(0.22 0.035 264)",
            color: "oklch(0.72 0.08 270)",
            border: "1px solid oklch(0.3 0.05 268)",
          }}
          onClick={onNewProject}
          data-ocid="sidebar.new_project.button"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>
    </aside>
  );
}
