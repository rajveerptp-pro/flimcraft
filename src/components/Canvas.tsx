import { PanelData } from "../types";

interface CanvasProps {
  panels: PanelData[];
  styleMode: string;
}

export function Canvas({ panels, styleMode }: CanvasProps) {
  const getAspectRatioClass = (ratio: string) => {
    switch (ratio) {
      case "4:3":
        return "aspect-[4/3]";
      case "16:9":
        return "aspect-[16/9]";
      case "1:1":
      default:
        return "aspect-square";
    }
  };

  const getPollinationsUrl = (prompt: string, seed: number, ratio: string) => {
    if (!prompt.trim()) return "";
    let width = 800;
    let height = 800;
    if (ratio === "16:9") {
      width = 1280;
      height = 720;
    } else if (ratio === "4:3") {
      width = 1024;
      height = 768;
    }

    const fullPrompt = `${prompt}, ${styleMode} art style, comic book panel, high quality, masterpiece`;
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(
      fullPrompt
    )}?width=${width}&height=${height}&nologo=true&seed=${seed}`;
  };

  return (
    <div className="flex-1 h-full overflow-y-auto bg-[#171717] p-8 lg:p-12 custom-scrollbar flex justify-center">
      <div
        id="storyboard-canvas"
        className="w-full max-w-4xl bg-neutral-100 p-4 md:p-8 rounded shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {panels.map((panel) => {
            const imgUrl = getPollinationsUrl(panel.visualPrompt, panel.seed, panel.aspectRatio);
            
            return (
              <div
                key={panel.id}
                className={`relative bg-white border-4 border-black overflow-hidden group ${getAspectRatioClass(
                  panel.aspectRatio
                )}`}
                style={{
                  // Slight drop shadow for the comic panel effect
                  boxShadow: "4px 4px 0 rgba(0,0,0,0.1)",
                }}
              >
                {/* Image Placeholder / Generated Image */}
                {imgUrl ? (
                  <img
                    src={imgUrl}
                    alt={panel.visualPrompt}
                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.2] contrast-[1.1] transition-transform group-hover:scale-105 duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-neutral-200">
                    <span className="text-neutral-400 font-medium text-sm px-4 text-center">
                      Write a visual prompt to generate art
                    </span>
                  </div>
                )}

                {/* Panel Number Badge */}
                <div className="absolute top-2 left-2 bg-black text-white text-[10px] font-bold px-2 py-0.5 z-10 rounded-sm">
                  {panel.panelNumber}
                </div>

                {/* Caption Box */}
                {panel.caption && (
                  <div className="absolute top-0 left-0 right-0 bg-yellow-100 border-b-2 border-black p-2 z-10 opacity-95">
                    <p className="text-black font-serif text-sm leading-snug">
                      {panel.caption}
                    </p>
                  </div>
                )}

                {/* Dialogue Bubble */}
                {panel.dialogue && (
                  <div className="absolute bottom-6 right-6 max-w-[70%] z-10">
                    <div className="relative bg-white border-2 border-black rounded-[2rem] p-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <p className="text-black text-sm font-semibold leading-tight">
                        {panel.dialogue}
                      </p>
                      {/* Speech Bubble Tail */}
                      <div className="absolute -bottom-2 left-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-black transform rotate-45 -translate-x-1/2 rounded-br-sm" />
                    </div>
                  </div>
                )}

                {/* SFX */}
                {panel.sfx && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none origin-center transform -rotate-12">
                    <span
                      className="text-4xl md:text-5xl font-black text-red-500 uppercase tracking-tighter"
                      style={{
                        WebkitTextStroke: "2px black",
                        textShadow: "4px 4px 0 #fff, 6px 6px 0 #000",
                      }}
                    >
                      {panel.sfx}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {panels.length === 0 && (
            <div className="col-span-full h-64 flex items-center justify-center text-neutral-500 italic">
              No panels yet. Use the AI Director or add a panel manually.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
