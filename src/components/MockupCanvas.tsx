import { forwardRef } from "react";
import { motion } from "framer-motion";

interface MockupCanvasProps {
  avatar: string;
  color: string;
  logo: string | null;
  scale: number;
  rotation: number;
  opacity: number;
}

export const MockupCanvas = forwardRef<HTMLDivElement, MockupCanvasProps>(
  ({ avatar, color, logo, scale, rotation, opacity }, ref) => {
    return (
      <div 
        ref={ref} 
        className="relative w-full h-full select-none bg-white flex items-center justify-center"
      >
        {/* Base Image */}
        <img 
          src={avatar} 
          alt="Mockup Base" 
          className="absolute inset-0 w-full h-full object-cover"
          crossOrigin="anonymous"
        />

        {/* Color Overlay */}
        {/* 
          We use mix-blend-mode: multiply to tint the t-shirt.
          For the specific user-provided image, it might need higher opacity or specific blend modes
          since the t-shirt is not perfectly white/flat. 
        */}
        <div 
          className="absolute inset-0 pointer-events-none transition-colors duration-300"
          style={{ 
            backgroundColor: color,
            mixBlendMode: "multiply" as const,
            opacity: color.toLowerCase() === "#ffffff" ? 0 : 0.7
          }}
        />

        {/* Logo Layer */}
        {logo && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              drag
              dragConstraints={ref as React.RefObject<HTMLDivElement>}
              dragMomentum={false}
              className="pointer-events-auto cursor-grab active:cursor-grabbing z-10"
              initial={{ x: 0, y: 0 }}
              style={{
                scale,
                rotate: rotation,
                opacity,
              }}
            >
              <img 
                src={logo} 
                alt="Logo" 
                className="max-w-[150px] max-h-[150px] object-contain drop-shadow-sm pointer-events-none"
                draggable={false}
              />
            </motion.div>
          </div>
        )}

        {/* Branding Watermark */}
        <div className="absolute bottom-6 right-8 text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] pointer-events-none select-none">
          DesignLab Mockup Engine
        </div>
      </div>
    );
  }
);

MockupCanvas.displayName = "MockupCanvas";