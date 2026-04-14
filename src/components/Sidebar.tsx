import { LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";

interface Avatar {
  id: string;
  name: string;
  url: string;
  icon: LucideIcon;
}

interface SidebarProps {
  avatars: Avatar[];
  selectedAvatar: Avatar;
  onAvatarSelect: (avatar: Avatar) => void;
  colors: string[];
  selectedColor: string;
  onColorSelect: (color: string) => void;
}

export function Sidebar({ 
  avatars, 
  selectedAvatar, 
  onAvatarSelect, 
  colors, 
  selectedColor, 
  onColorSelect 
}: SidebarProps) {
  return (
    <aside className="w-72 bg-white border-r flex flex-col h-full z-20 shrink-0 shadow-xl shadow-slate-200/50 relative">
      <div className="p-6 overflow-y-auto flex-1 space-y-8">
        {/* Avatar Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Mockup Style</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {avatars.map((avatar) => {
              const Icon = avatar.icon;
              return (
                <button
                  key={avatar.id}
                  onClick={() => onAvatarSelect(avatar)}
                  className={cn(
                    "flex items-center gap-4 p-3 rounded-2xl border-2 transition-all duration-200 text-left group",
                    selectedAvatar.id === avatar.id 
                      ? "border-blue-600 bg-blue-50 shadow-sm ring-1 ring-blue-600/20" 
                      : "border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 overflow-hidden relative",
                    selectedAvatar.id === avatar.id 
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200" 
                      : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-500"
                  )}>
                    {/* Use background image preview for the avatar if it's the main one */}
                    {avatar.id === "main-model" ? (
                      <img src={avatar.url} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <span className={cn(
                      "block font-bold text-sm",
                      selectedAvatar.id === avatar.id ? "text-blue-900" : "text-slate-700"
                    )}>{avatar.name}</span>
                    <span className="text-xs text-slate-400">Front view mockup</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Color Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Fabric Color</h3>
            <span className="text-xs font-mono font-medium text-slate-400 uppercase">{selectedColor}</span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => onColorSelect(color)}
                className={cn(
                  "w-12 h-12 rounded-full border-2 transition-all relative group shadow-sm",
                  selectedColor === color ? "border-slate-900 scale-110 shadow-md ring-2 ring-slate-900/10" : "border-slate-100 hover:scale-105"
                )}
                style={{ backgroundColor: color }}
              >
                {selectedColor === color && (
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        color.toLowerCase() === "#ffffff" ? "bg-slate-900" : "bg-white"
                      )} />
                   </div>
                )}
              </button>
            ))}
          </div>
          <div className="mt-4">
            <div className="flex items-center gap-2 p-1 bg-slate-50 rounded-lg border border-slate-200">
               <input 
                type="color" 
                value={selectedColor}
                onChange={(e) => onColorSelect(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-none bg-transparent"
              />
              <span className="text-[10px] font-bold text-slate-400 uppercase">Custom Picker</span>
            </div>
          </div>
        </section>
      </div>
      
      <div className="p-6 border-t bg-slate-50/50">
        <div className="p-4 rounded-xl bg-blue-600/5 border border-blue-600/10">
          <p className="text-xs text-blue-900 leading-relaxed font-bold">
            Mockup Engine v1.0
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            Powered by React 19 & Framer Motion
          </p>
        </div>
      </div>
    </aside>
  );
}