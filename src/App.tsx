import { useState, useEffect } from "react";
import { Topbar, STYLES } from "./components/Topbar";
import { Sidebar } from "./components/Sidebar";
import { Canvas } from "./components/Canvas";
import { ApiKeyModal } from "./components/ApiKeyModal";
import { PanelData } from "./types";

export default function App() {
  const [projectTitle, setProjectTitle] = useState(() => {
    return localStorage.getItem("fc_projectTitle") || "";
  });
  const [styleMode, setStyleMode] = useState(() => {
    return localStorage.getItem("fc_styleMode") || STYLES[0];
  });
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem("fc_apiKey") || "";
  });
  const [panels, setPanels] = useState<PanelData[]>(() => {
    const saved = localStorage.getItem("fc_panels");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: crypto.randomUUID(),
        panelNumber: 1,
        shotType: "Wide Shot",
        visualPrompt: "A futuristic cyberpunk city in the rain, neon lights reflecting on wet pavement.",
        caption: "Year 2142. Sector 4.",
        dialogue: "",
        sfx: "",
        aspectRatio: "1:1",
        seed: Math.floor(Math.random() * 100000),
      },
    ];
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Persist state
  useEffect(() => {
    localStorage.setItem("fc_projectTitle", projectTitle);
  }, [projectTitle]);

  useEffect(() => {
    localStorage.setItem("fc_styleMode", styleMode);
  }, [styleMode]);

  useEffect(() => {
    localStorage.setItem("fc_apiKey", apiKey);
  }, [apiKey]);

  useEffect(() => {
    localStorage.setItem("fc_panels", JSON.stringify(panels));
  }, [panels]);

  const handleGenerateFromPlot = async (plot: string) => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-storyboard", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ plot, customKey: apiKey }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed");
      }

      if (data.panels && Array.isArray(data.panels)) {
        const newPanels: PanelData[] = data.panels.map((p: any, i: number) => ({
          id: crypto.randomUUID(),
          panelNumber: p.panelNumber || i + 1,
          shotType: p.shotType || "Wide Shot",
          visualPrompt: p.visualPrompt || "",
          caption: p.caption || "",
          dialogue: p.dialogue || "",
          sfx: p.sfx || "",
          aspectRatio: "1:1",
          seed: Math.floor(Math.random() * 100000),
        }));
        setPanels(newPanels);
      }
    } catch (error: any) {
      console.error(error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(panels, null, 2));
    const dlAnchorElem = document.createElement("a");
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `${projectTitle || "Storyboard"}.json`);
    dlAnchorElem.click();
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-neutral-900 text-neutral-100 font-sans">
      <Topbar
        projectTitle={projectTitle}
        setProjectTitle={setProjectTitle}
        styleMode={styleMode}
        setStyleMode={setStyleMode}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onExportJson={handleExportJson}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          panels={panels}
          setPanels={setPanels}
          onGenerateFromPlot={handleGenerateFromPlot}
          isGenerating={isGenerating}
        />
        <Canvas panels={panels} styleMode={styleMode} />
      </div>

      <ApiKeyModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />
    </div>
  );
}

