import { useState, useRef, useCallback } from "react";
import { Toaster, toast } from "sonner";
import { 
  Download, 
  RotateCcw, 
  User, 
  UserCircle, 
  Shirt,
  Users
} from "lucide-react";
import { toPng } from "html-to-image";
import { Sidebar } from "./components/Sidebar";
import { MockupCanvas } from "./components/MockupCanvas";
import { Controls } from "./components/Controls";

const AVATARS = [
  {
    id: "main-model",
    name: "Model Avatar",
    url: "https://storage.googleapis.com/dala-prod-public-storage/attachments/4d0789e4-136d-47d6-bd1f-2da10ac3200c/1776155926101_pexels-mart-production-8217291.jpg",
    icon: Users,
  },
  {
    id: "male",
    name: "Male Model",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/40c697fe-a6f5-498c-a0ab-dc8c06c5a0e4/male-white-tshirt-56ece25e-1776155607773.webp",
    icon: User,
  },
  {
    id: "female",
    name: "Female Model",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/40c697fe-a6f5-498c-a0ab-dc8c06c5a0e4/female-white-tshirt-949650cc-1776155607506.webp",
    icon: UserCircle,
  },
  {
    id: "flat",
    name: "Flat Lay",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/40c697fe-a6f5-498c-a0ab-dc8c06c5a0e4/flat-white-tshirt-a4fd7d24-1776155606999.webp",
    icon: Shirt,
  },
];

const COLORS = [
  "#FFFFFF", // White
  "#000000", // Black
  "#2563EB", // Blue
  "#EF4444", // Red
  "#10B981", // Green
  "#F59E0B", // Amber
  "#8B5CF6", // Violet
  "#EC4899", // Pink
  "#64748B", // Slate
  "#B91C1C", // Dark Red
  "#1E3A8A", // Navy
  "#14532D", // Dark Green
];

function App() {
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [tshirtColor, setTshirtColor] = useState("#FFFFFF");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoScale, setLogoScale] = useState(1);
  const [logoRotation, setLogoRotation] = useState(0);
  const [logoOpacity, setLogoOpacity] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("File size should be less than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (readerEvent) => {
        setLogo(readerEvent.target?.result as string);
        toast.success("Logo uploaded successfully");
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogo(null);
    setLogoScale(1);
    setLogoRotation(0);
    toast.success("Logo removed");
  };

  const resetAll = () => {
    setTshirtColor("#FFFFFF");
    setLogo(null);
    setLogoScale(1);
    setLogoRotation(0);
    setLogoOpacity(1);
    toast.success("Settings reset");
  };

  const exportMockup = useCallback(async () => {
    if (canvasRef.current === null) return;
    setIsExporting(true);
    const loadingToast = toast.loading("Exporting mockup...");

    try {
      const dataUrl = await toPng(canvasRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `tshirt-mockup-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      toast.dismiss(loadingToast);
      toast.success("Mockup saved successfully!");
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error("Failed to export mockup");
      console.error(err);
    } finally {
      setIsExporting(false);
    }
  }, [canvasRef]);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Toaster position="top-center" richColors />
      
      {/* Sidebar - Controls */}
      <Sidebar 
        avatars={AVATARS} 
        selectedAvatar={selectedAvatar} 
        onAvatarSelect={setSelectedAvatar}
        colors={COLORS}
        selectedColor={tshirtColor}
        onColorSelect={setTshirtColor}
      />

      {/* Main Area */}
      <main className="flex-1 flex flex-col h-full">
        {/* Toolbar */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Shirt className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">DesignLab <span className="text-blue-600">Mockup</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={resetAll}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              onClick={exportMockup}
              disabled={isExporting}
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-md"
            >
              <Download className="w-4 h-4" />
              {isExporting ? "Exporting..." : "Export Image"}
            </button>
          </div>
        </header>

        {/* Workspace */}
        <div className="flex-1 flex overflow-hidden">
          {/* Canvas */}
          <div className="flex-1 p-8 flex items-center justify-center bg-slate-100/50 overflow-auto relative group">
             <div className="max-w-[800px] w-full aspect-[4/5] bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/50 relative">
                <MockupCanvas 
                  ref={canvasRef}
                  avatar={selectedAvatar.url}
                  color={tshirtColor}
                  logo={logo}
                  scale={logoScale}
                  rotation={logoRotation}
                  opacity={logoOpacity}
                />
             </div>
          </div>

          {/* Properties Panel (Right) */}
          <Controls 
            logo={logo}
            onLogoUpload={handleLogoUpload}
            onRemoveLogo={removeLogo}
            scale={logoScale}
            onScaleChange={setLogoScale}
            rotation={logoRotation}
            onRotationChange={setLogoRotation}
            opacity={logoOpacity}
            onOpacityChange={setLogoOpacity}
          />
        </div>
      </main>
    </div>
  );
}

export default App;