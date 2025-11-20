import { useState } from "react";
import { GlassCard } from "./GlassCard";
import { Slider } from "./ui/slider";

export const InteractiveGlassDemo = () => {
  const [blur, setBlur] = useState([16]);
  const [opacity, setOpacity] = useState([15]);

  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-semibold mb-4">Interactive Glass Effect</h3>
          <p className="text-muted-foreground mb-6">
            Adjust the blur and opacity to see how Liquid Glass adapts to different levels of transparency and depth.
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium mb-3 block">
              Backdrop Blur: {blur[0]}px
            </label>
            <Slider
              value={blur}
              onValueChange={setBlur}
              min={0}
              max={40}
              step={1}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-3 block">
              Background Opacity: {opacity[0]}%
            </label>
            <Slider
              value={opacity}
              onValueChange={setOpacity}
              min={0}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
        </div>

        <div className="p-4 rounded-lg glass text-sm text-muted-foreground">
          <code className="text-primary">backdrop-filter: blur({blur[0]}px);</code>
          <br />
          <code className="text-primary">background: rgba(255, 255, 255, {opacity[0] / 100});</code>
        </div>
      </div>

      <div className="relative min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-accent/20 to-background p-8">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary/40"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-accent/40"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-primary/30"></div>
        </div>

        {/* Interactive glass card */}
        <div className="relative z-10">
          <div
            className="rounded-2xl p-8 shadow-2xl transition-all duration-300"
            style={{
              backdropFilter: `blur(${blur[0]}px)`,
              WebkitBackdropFilter: `blur(${blur[0]}px)`,
              background: `linear-gradient(135deg, rgba(255, 255, 255, ${opacity[0] / 100}) 0%, rgba(240, 248, 255, ${(opacity[0] - 10) / 100}) 100%)`,
              border: "1px solid rgba(255, 255, 255, 0.3)",
            }}
          >
            <h4 className="text-xl font-semibold mb-3">Dynamic Glass Panel</h4>
            <p className="text-muted-foreground mb-4">
              This panel demonstrates how Liquid Glass creates visual hierarchy through layered transparency.
            </p>
            <div className="flex gap-2">
              <div className="w-12 h-12 rounded-lg bg-primary/80"></div>
              <div className="w-12 h-12 rounded-lg bg-accent/80"></div>
              <div className="w-12 h-12 rounded-lg bg-primary/60"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
