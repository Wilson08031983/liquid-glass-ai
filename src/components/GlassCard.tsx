import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  intensity?: "light" | "strong";
  hover?: boolean;
}

export const GlassCard = ({ 
  children, 
  className, 
  intensity = "light",
  hover = true 
}: GlassCardProps) => {
  return (
    <div
      className={cn(
        "rounded-2xl shadow-lg transition-all duration-500",
        intensity === "light" ? "glass" : "glass-strong",
        hover && "hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
};
