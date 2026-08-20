export interface PanelData {
  id: string;
  panelNumber: number;
  shotType: string;
  visualPrompt: string;
  caption: string;
  dialogue: string;
  sfx: string;
  aspectRatio: '1:1' | '4:3' | '16:9';
  seed: number;
}
