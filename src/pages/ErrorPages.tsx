import React from "react";
import {
  FileQuestion,
  ServerCrash,
  WifiOff,
  Compass,
  ArrowLeft
} from "lucide-react";

interface ErrorPagesProps {
  type: "404" | "500" | "offline";
  onNavigate: (route: string) => void;
}

export const ErrorPages: React.FC<ErrorPagesProps> = ({ type, onNavigate }) => {
  return (
    <div className="font-sans min-h-[80vh] flex items-center justify-center bg-slate-50 dark:bg-zinc-950 p-6 select-none-card py-20 text-xs">
      <div className="bg-white dark:bg-zinc-900 border border-slate-205 dark:border-zinc-805 rounded-3xl p-8 md:p-12 max-w-md w-full text-center shadow-lg space-y-6">
        
        {/* Render fitting illustrations based on error types */}
        {type === "404" && (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
              <FileQuestion className="w-9 h-9" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100">404: Screen Not Located</h1>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
              We look for acoustical references everywhere but could not locate the screen coordinates you asked for.
            </p>
          </div>
        )}

        {type === "500" && (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto animate-bounce">
              <ServerCrash className="w-9 h-9" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100">500: Database Crashing</h1>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
              The auditory servers recorded an overflow processing signals. Please restart your active application servers.
            </p>
          </div>
        )}

        {type === "offline" && (
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto animate-pulse">
              <WifiOff className="w-9 h-9" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100">Network Connection Broken</h1>
            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
              We need active network sockets to stream high-fidelity codecs. Please verify your ethernet brackets are couple checked.
            </p>
          </div>
        )}

        {/* Action button */}
        <div className="pt-4 border-t flex flex-col gap-2">
          <button
            onClick={() => onNavigate("home")}
            className="w-full bg-primary hover:bg-slate-800 text-white font-extrabold h-11 rounded-xl transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer"
            id="error-return-home-btn"
          >
            <Compass className="w-4 h-4 text-white" />
            Return to Explore Home
          </button>
          
          <button
            onClick={() => window.history.back()}
            className="w-full text-slate-500 hover:text-slate-705 font-bold h-10 rounded-xl hover:bg-slate-50 flex items-center justify-center gap-1 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Go back to older panel
          </button>
        </div>
      </div>
    </div>
  );
};
