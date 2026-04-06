import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  DollarSign,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  Star,
  Zap,
} from "lucide-react";
import { useState } from "react";

interface TopNavProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const NAV_LINKS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "history", label: "History", icon: History },
  { id: "features", label: "Features", icon: Star },
  { id: "pricing", label: "Pricing", icon: DollarSign },
];

export function TopNav({ activeTab = "dashboard", onTabChange }: TopNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-5 h-[56px] border-b"
      style={{
        background: "oklch(0.13 0.022 265 / 0.95)",
        backdropFilter: "blur(12px)",
        borderColor: "oklch(0.25 0.035 264)",
      }}
    >
      {/* Brand – mobile only */}
      <div className="flex lg:hidden items-center gap-2 mr-4">
        <div className="w-7 h-7 rounded-md flex items-center justify-center purple-gradient">
          <Zap className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-[14px] font-bold purple-gradient-text">SGen</span>
      </div>

      {/* Nav links */}
      <nav className="flex items-center gap-1">
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          const isActive = activeTab === link.id;
          return (
            <button
              type="button"
              key={link.id}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-all duration-150 ${
                isActive ? "" : "hover:bg-white/5"
              }`}
              style={{
                color: isActive
                  ? "oklch(0.72 0.2 278)"
                  : "oklch(0.62 0.03 265)",
                background: isActive ? "oklch(0.22 0.04 268)" : undefined,
              }}
              onClick={() => onTabChange?.(link.id)}
              data-ocid={`nav.${link.id}.link`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:block">{link.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User menu */}
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all duration-150 hover:bg-white/5"
            data-ocid="nav.user_menu.button"
          >
            <Avatar className="w-7 h-7">
              <AvatarFallback
                className="text-[11px] font-bold"
                style={{ background: "oklch(0.38 0.14 275)", color: "white" }}
              >
                JD
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:flex flex-col items-start">
              <span
                className="text-[12px] font-medium"
                style={{ color: "oklch(0.85 0.015 265)" }}
              >
                Jordan Dev
              </span>
              <span
                className="text-[10px]"
                style={{ color: "oklch(0.48 0.025 265)" }}
              >
                Pro Plan
              </span>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
              style={{ color: "oklch(0.48 0.025 265)" }}
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-44"
          style={{
            background: "oklch(0.2 0.03 265)",
            border: "1px solid oklch(0.3 0.045 264)",
          }}
        >
          <DropdownMenuItem
            className="gap-2 text-[13px] cursor-pointer"
            style={{ color: "oklch(0.84 0.14 85)" }}
            data-ocid="nav.upgrade.button"
          >
            <Zap className="w-3.5 h-3.5" />
            Upgrade Plan
          </DropdownMenuItem>
          <DropdownMenuItem
            className="gap-2 text-[13px] cursor-pointer"
            style={{ color: "oklch(0.78 0.02 265)" }}
            data-ocid="nav.settings.button"
          >
            <Settings className="w-3.5 h-3.5" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem
            className="gap-2 text-[13px] cursor-pointer"
            style={{ color: "oklch(0.65 0.02 265)" }}
            data-ocid="nav.logout.button"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
