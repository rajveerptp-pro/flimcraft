import { Settings, Download, Code } from "lucide-react";
import html2canvas from "html2canvas";

interface TopbarProps {
  projectTitle: string;
  setProjectTitle: (title: string) => void;
  styleMode: string;
  setStyleMode: (style: string) => void;
  onOpenSettings: () => void;
  onExportJson: () => void;
}

export const STYLES = [
  "Comic Noir",
  "Cinematic Anime",
  "Cyberpunk",
  "Minimalist Vector",
  "Ink Wash",
];

export function Topbar({
  projectTitle,
  setProjectTitle,
  styleMode,
  setStyleMode,
  onOpenSettings,
  onExportJson,
}: TopbarProps) {
  const handleExportPNG = async () => {
    const element = document.getElementById("storyboard-canvas");
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#171717", // neutral-900
      });
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${projectTitle || "Storyboard"}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
      alert("Failed to export as PNG.");
    }
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b bg-neutral-900 border-neutral-800">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-neutral-950">
            <span className="font-bold">FC</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            FrameCraft
          </h1>
        </div>
        <div className="w-px h-6 bg-neutral-800"></div>
        <input
          type="text"
          value={projectTitle}
          onChange={(e) => setProjectTitle(e.target.value)}
          placeholder="Untitled Project"
          className="px-2 py-1 text-lg font-medium bg-transparent border border-transparent rounded hover:bg-neutral-800 focus:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-100 placeholder-neutral-500"
        />
      </div>

      <div className="flex items-center gap-4">
        <select
          value={styleMode}
          onChange={(e) => setStyleMode(e.target.value)}
          className="px-3 py-1.5 text-sm bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
        >
          {STYLES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button
          onClick={onExportJson}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors border rounded-lg border-neutral-700 text-neutral-300 hover:bg-neutral-800"
          title="Export JSON"
        >
          <Code className="w-4 h-4" />
          JSON
        </button>

        <button
          onClick={handleExportPNG}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors rounded-lg bg-amber-500 text-neutral-950 hover:bg-amber-400"
        >
          <Download className="w-4 h-4" />
          Export PNG
        </button>

        <button
          onClick={onOpenSettings}
          className="p-1.5 transition-colors border rounded-lg border-neutral-700 text-neutral-400 hover:bg-neutral-800 hover:text-white"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
