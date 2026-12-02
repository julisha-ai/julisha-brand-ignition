import { useState } from "react";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { IconDialogueMatrix } from "@/components/icons/JulishaIcons";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen ? (
        <Button
          onClick={() => setIsOpen(true)}
          size="icon"
          className="h-13 w-13 rounded-2xl btn-glass-gold shadow-2xl"
          aria-label="Open Julisha Chat Assistant"
        >
          <IconDialogueMatrix className="h-6 w-6" />
        </Button>
      ) : (
        <div className="glass-card-light overflow-hidden shadow-2xl w-[90vw] sm:w-[400px] h-[600px] max-h-[80vh] border-2 border-slate-900">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 text-white border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FFD700]">
              <IconDialogueMatrix className="w-4 h-4" />
              <span>Julisha AI Concierge</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-[#FFD700] hover:bg-white/10 h-8 w-8"
              aria-label="Close Chat Assistant"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <iframe
            src="https://voiceglow.org/app/na/render/x92l42ahvgi8m15/iframe"
            title="Julisha Chat Assistant"
            className="w-full h-[calc(100%-48px)]"
          />
        </div>
      )}
    </div>
  );
}
