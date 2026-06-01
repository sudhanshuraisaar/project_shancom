import { Bot, Send, X } from "lucide-react";
import { useUiStore } from "../../store/useUiStore.js";

export default function AiChat() {
  const { chatOpen, toggleChat } = useUiStore();
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {chatOpen && (
        <div className="glass mb-3 w-[min(360px,calc(100vw-2.5rem))] rounded-lg">
          <div className="flex items-center justify-between border-b border-white/10 p-4">
            <div className="flex items-center gap-2 font-bold text-white"><Bot size={18} /> Shancom AI</div>
            <button onClick={toggleChat} aria-label="Close chat"><X size={18} /></button>
          </div>
          <div className="space-y-3 p-4 text-sm text-slate-300">
            <div className="rounded-md bg-white/5 p-3">Tell me what you want to build and I can suggest a project plan, team shape, and timeline.</div>
            <div className="rounded-md bg-cyan-300/10 p-3 text-cyan-100">Try: “I need an AI-enabled CRM MVP.”</div>
          </div>
          <div className="flex gap-2 border-t border-white/10 p-3">
            <input className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none" placeholder="Ask about services" />
            <button className="grid h-10 w-10 place-items-center rounded-md bg-cyan-300 text-slate-950" aria-label="Send"><Send size={16} /></button>
          </div>
        </div>
      )}
      <button onClick={toggleChat} className="grid h-14 w-14 place-items-center rounded-full bg-cyan-300 text-slate-950 shadow-glow" aria-label="Open AI chat">
        <Bot size={24} />
      </button>
    </div>
  );
}
