import { motion } from "motion/react";

interface EngineeringVisualProps {
  src?: string;
  className?: string;
}

export default function EngineeringVisual({
  src = "/videos/engineering-artifact.mp4",
  className = "",
}: EngineeringVisualProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative isolate w-full max-w-190 ${className}`}
      aria-hidden="true"
    >
      {/* Ambient illumination */}
      <div className="absolute inset-[15%] rounded-full bg-[#0FD759]/8 blur-[110px]" />

      {/* Video container */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 68% at 50% 50%, black 0%, rgba(0,0,0,0.85) 0%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 68% 68% at 50% 50%, black 0%, rgba(0,0,0,0.85) 0%, transparent 100%)",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="
            relative z-10
            block w-full h-auto
            object-contain
            mix-blend-screen
          "
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
    </motion.div>
  );
}
