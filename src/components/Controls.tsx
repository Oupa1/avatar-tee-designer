import { Plus, Trash2, Maximize2, RefreshCw, Layers } from "lucide-react";
import { cn } from "../lib/utils";

interface ControlsProps {
  logo: string | null;
  onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveLogo: () => void;
  scale: number;
  onScaleChange: (scale: number) => void;
  rotation: number;
  onRotationChange: (rotation: number) => void;
  opacity: number;
  onOpacityChange: (opacity: number) => void;
}

export function Controls({
  logo,
  onLogoUpload,
  onRemoveLogo,
  scale,
  onScaleChange,
  rotation,
  onRotationChange,
  opacity,
  onOpacityChange,
}: ControlsProps) {
  return (
    <aside className="w-80 bg-white border-l flex flex-col h-full z-20 shrink-0">
      <div className="p-6 overflow-y-auto flex-1 space-y-8">
        {/* Logo Upload Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Logo Design</h3>
          </div>
          
          {!logo ? (
            <label className="flex flex-col items-center justify-center w-full aspect-square border-2 border-dashed border-slate-200 rounded-3xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors mb-4">
                  <Plus className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-700">Upload Image</p>
                <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG (Max 2MB)</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={onLogoUpload} />
            </label>
          ) : (
            <div className="space-y-4">
              <div className="relative group rounded-3xl overflow-hidden border-2 border-slate-100 aspect-square flex items-center justify-center bg-slate-50 p-6">
                <img src={logo} alt="Current Logo" className="max-w-full max-h-full object-contain" />
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button 
                    onClick={onRemoveLogo}
                    className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                   >
                     <Trash2 className="w-6 h-6" />
                   </button>
                </div>
              </div>
              
              <div className="space-y-6 pt-4">
                {/* Scale Control */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Maximize2 className="w-4 h-4 text-slate-400" />
                      Scale
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{Math.round(scale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="3"
                    step="0.1"
                    value={scale}
                    onChange={(e) => onScaleChange(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                {/* Rotation Control */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <RefreshCw className="w-4 h-4 text-slate-400" />
                      Rotation
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{rotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    value={rotation}
                    onChange={(e) => onRotationChange(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>

                {/* Opacity Control */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Layers className="w-4 h-4 text-slate-400" />
                      Opacity
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{Math.round(opacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={opacity}
                    onChange={(e) => onOpacityChange(parseFloat(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      <div className="p-6 border-t bg-slate-50/50">
        <div className="flex items-center gap-3 text-slate-500">
           <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
              <RefreshCw className="w-4 h-4 text-slate-400" />
           </div>
           <p className="text-[11px] leading-tight">
             Drag the logo directly on the mockup to reposition it. Use the sliders for precision.
           </p>
        </div>
      </div>
    </aside>
  );
}