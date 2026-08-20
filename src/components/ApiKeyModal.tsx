import { X } from "lucide-react";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  setApiKey: (key: string) => void;
}

export function ApiKeyModal({
  isOpen,
  onClose,
  apiKey,
  setApiKey,
}: ApiKeyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md p-6 border rounded-xl bg-neutral-900 border-neutral-700 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-neutral-100">Settings</h2>
          <button
            onClick={onClose}
            className="p-1 transition-colors rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="mb-4 text-sm text-neutral-400">
          Enter your Gemini API Key to enable AI storyboarding. If left blank,
          the application will attempt to use the server's default environment
          key.
        </p>
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-neutral-300">
              Gemini API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3 py-2 text-sm border rounded-lg bg-neutral-950 border-neutral-700 text-neutral-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 placeholder-neutral-600"
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium transition-colors rounded-lg bg-amber-500 text-neutral-950 hover:bg-amber-400"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
