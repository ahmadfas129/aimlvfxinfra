import { Cloud } from "lucide-react";

export function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 text-white shadow-lg shadow-blue-500/25">
        <Cloud className="h-5 w-5" />
      </div>
      <div>
        <div className="text-sm font-semibold tracking-[0.24em] text-slate-500">AIMLVFXInfra</div>
        <div className="text-xs text-slate-500">AI cloud infrastructure platform</div>
      </div>
    </div>
  );
}