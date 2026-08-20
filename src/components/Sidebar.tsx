import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, Wand2, Loader2 } from "lucide-react";
import { PanelData } from "../types";

interface SidebarProps {
  panels: PanelData[];
  setPanels: (panels: PanelData[] | ((prev: PanelData[]) => PanelData[])) => void;
  onGenerateFromPlot: (plot: string) => Promise<void>;
  isGenerating: boolean;
}

const SHOT_TYPES = [
  "Wide Shot",
  "Close-Up",
  "Over-the-Shoulder",
  "Medium Shot",
  "Extreme Close-Up",
  "Establishing Shot",
];

const ASPECT_RATIOS = ["1:1", "4:3", "16:9"];

export function Sidebar({
  panels,
  setPanels,
  onGenerateFromPlot,
  isGenerating,
}: SidebarProps) {
  const [plot, setPlot] = useState("");

  const handleGenerate = () => {
    if (!plot.trim()) return;
    onGenerateFromPlot(plot);
  };

  const updatePanel = (id: string, updates: Partial<PanelData>) => {
    setPanels((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const movePanel = (index: number, direction: -1 | 1) => {
    setPanels((prev) => {
      const newPanels = [...prev];
      if (index + direction < 0 || index + direction >= newPanels.length)
        return prev;
      const temp = newPanels[index];
      newPanels[index] = newPanels[index + direction];
      newPanels[index + direction] = temp;
      
      // Update panel numbers
      return newPanels.map((p, i) => ({ ...p, panelNumber: i + 1 }));
    });
  };

  const removePanel = (id: string) => {
    setPanels((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      return filtered.map((p, i) => ({ ...p, panelNumber: i + 1 }));
    });
  };

  const addPanel = () => {
    setPanels((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        panelNumber: prev.length + 1,
        shotType: "Wide Shot",
        visualPrompt: "",
        caption: "",
        dialogue: "",
        sfx: "",
        aspectRatio: "1:1",
        seed: Math.floor(Math.random() * 100000),
      },
    ]);
  };

  return (
    <div className="flex flex-col w-1/3 min-w-[320px] max-w-md h-full border-r border-neutral-800 bg-neutral-900 overflow-y-auto custom-scrollbar">
      {/* Plot generator section */}
      <div className="p-4 border-b border-neutral-800 shrink-0">
        <h2 className="mb-2 text-sm font-semibold tracking-wider text-neutral-400 uppercase">
          AI Director
        </h2>
        <textarea
          value={plot}
          onChange={(e) => setPlot(e.target.value)}
          placeholder="Describe a short plot (e.g., A cyber-ninja infiltrates a neon-lit corporate tower to steal a datapad, but gets ambushed by a robot guard...)"
          className="w-full h-24 p-3 text-sm bg-neutral-950 border border-neutral-700 rounded-lg text-neutral-100 focus:ring-1 focus:ring-amber-500 focus:border-amber-500 placeholder-neutral-600 resize-none mb-3"
        />
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !plot.trim()}
          className="flex items-center justify-center w-full gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-lg bg-neutral-800 text-amber-500 hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed border border-amber-500/20 hover:border-amber-500/50"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Wand2 className="w-4 h-4" />
          )}
          {isGenerating ? "Generating Panels..." : "Auto-Storyboard from Plot"}
        </button>
      </div>

      {/* Script Builder section */}
      <div className="flex-1 p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-semibold tracking-wider text-neutral-400 uppercase">
            Script Builder
          </h2>
          <span className="text-xs text-neutral-500">
            {panels.length} panels
          </span>
        </div>

        <div className="space-y-4">
          {panels.map((panel, index) => (
            <div
              key={panel.id}
              className="p-4 border rounded-xl bg-neutral-950 border-neutral-800 flex flex-col gap-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
                  Panel {panel.panelNumber}
                </span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => movePanel(index, -1)}
                    disabled={index === 0}
                    className="p-1 text-neutral-500 hover:text-white disabled:opacity-30"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => movePanel(index, 1)}
                    disabled={index === panels.length - 1}
                    className="p-1 text-neutral-500 hover:text-white disabled:opacity-30"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removePanel(panel.id)}
                    className="p-1 text-red-400 hover:text-red-300 ml-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-neutral-500 mb-1">
                    Shot Type
                  </label>
                  <select
                    value={panel.shotType}
                    onChange={(e) =>
                      updatePanel(panel.id, { shotType: e.target.value })
                    }
                    className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs rounded p-1.5 focus:border-amber-500 focus:outline-none"
                  >
                    {SHOT_TYPES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-neutral-500 mb-1">
                    Ratio
                  </label>
                  <select
                    value={panel.aspectRatio}
                    onChange={(e) =>
                      updatePanel(panel.id, {
                        aspectRatio: e.target.value as any,
                      })
                    }
                    className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs rounded p-1.5 focus:border-amber-500 focus:outline-none"
                  >
                    {ASPECT_RATIOS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-500 mb-1">
                  Visual Prompt
                </label>
                <textarea
                  value={panel.visualPrompt}
                  onChange={(e) =>
                    updatePanel(panel.id, { visualPrompt: e.target.value })
                  }
                  className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs rounded p-2 focus:border-amber-500 focus:outline-none h-16 resize-none"
                  placeholder="Describe the scene visually..."
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-500 mb-1">
                  Caption
                </label>
                <input
                  type="text"
                  value={panel.caption}
                  onChange={(e) =>
                    updatePanel(panel.id, { caption: e.target.value })
                  }
                  className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs rounded p-2 focus:border-amber-500 focus:outline-none"
                  placeholder="Meanwhile..."
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-500 mb-1">
                  Dialogue
                </label>
                <input
                  type="text"
                  value={panel.dialogue}
                  onChange={(e) =>
                    updatePanel(panel.id, { dialogue: e.target.value })
                  }
                  className="w-full bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs rounded p-2 focus:border-amber-500 focus:outline-none"
                  placeholder="Character: Watch out!"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-500 mb-1">
                  SFX
                </label>
                <input
                  type="text"
                  value={panel.sfx}
                  onChange={(e) =>
                    updatePanel(panel.id, { sfx: e.target.value })
                  }
                  className="w-full bg-neutral-900 border border-neutral-700 text-amber-400 font-bold text-xs rounded p-2 focus:border-amber-500 focus:outline-none uppercase"
                  placeholder="BAM!"
                />
              </div>
            </div>
          ))}

          <button
            onClick={addPanel}
            className="flex items-center justify-center w-full gap-2 p-3 text-sm border-2 border-dashed rounded-xl border-neutral-800 text-neutral-500 hover:text-amber-500 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Panel
          </button>
        </div>
      </div>
    </div>
  );
}
