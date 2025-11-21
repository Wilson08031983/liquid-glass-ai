import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import logo from "@/assets/mzansi-reporta-logo.png";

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
            <div className="flex items-center gap-3">
              <img src={logo} alt="Mzansi Reporta Logo" className="w-12 h-12 object-contain" />
              <span className="text-lg font-semibold">Mzansi Reporta</span>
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
