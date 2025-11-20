import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

export const GlassNav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-4" : "py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={cn(
            "rounded-2xl transition-all duration-500",
            scrolled ? "glass-strong shadow-xl" : "glass"
          )}
        >
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold">Liquid Glass</span>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                className="hover:bg-primary/10 transition-colors"
                onClick={() => scrollToSection("features")}
              >
                Features
              </Button>
              <Button
                variant="ghost"
                className="hover:bg-primary/10 transition-colors"
                onClick={() => scrollToSection("principles")}
              >
                Principles
              </Button>
              <Button
                variant="ghost"
                className="hover:bg-primary/10 transition-colors"
                onClick={() => scrollToSection("cta")}
              >
                Get Started
              </Button>
            </div>

            <Button
              size="sm"
              className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Documentation
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
