import { Droplets, Sparkles, Layers, Zap, Globe, Palette, Waves, Triangle } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { FeatureCard } from "@/components/FeatureCard";
import { GlassNav } from "@/components/GlassNav";
import { AnimatedSection } from "@/components/AnimatedSection";
import { InteractiveGlassDemo } from "@/components/InteractiveGlassDemo";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/liquid-glass-hero.jpg";

const Index = () => {
  const features = [
    {
      icon: Droplets,
      title: "Fluid Design",
      description: "Experience the seamless flow of liquid glass effects with dynamic materials that adapt to your content.",
    },
    {
      icon: Sparkles,
      title: "Optical Clarity",
      description: "Crystal-clear interfaces that combine transparency and depth for a sophisticated visual hierarchy.",
    },
    {
      icon: Layers,
      title: "Layered Depth",
      description: "Multi-dimensional layouts that create engaging spatial relationships between interface elements.",
    },
    {
      icon: Zap,
      title: "Smooth Animations",
      description: "Buttery transitions and interactions that feel natural and responsive to every gesture.",
    },
    {
      icon: Globe,
      title: "Universal Design",
      description: "Consistent experience across all platforms while respecting native conventions.",
    },
    {
      icon: Palette,
      title: "Adaptive Colors",
      description: "Intelligent color system that maintains legibility while letting content shine through.",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <GlassNav />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        </div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
          <div className="animate-float">
            <GlassCard intensity="strong" hover={false} className="p-12 md:p-16 max-w-4xl mx-auto">
              <div className="mb-6 inline-flex items-center px-4 py-2 rounded-full glass text-sm font-medium text-primary">
                <Sparkles className="w-4 h-4 mr-2" />
                Introducing Liquid Glass
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent leading-tight">
                The Future of
                <br />
                Interface Design
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Experience the seamless blend of glass-like clarity and fluid motion. 
                A new design language that brings depth, hierarchy, and harmony to every interaction.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6 rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300"
                  onClick={() => scrollToSection("features")}
                >
                  Explore Features
                </Button>
                <Button
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-xl glass-strong hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  View Documentation
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <AnimatedSection id="demo" className="relative py-32 px-6 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-6 text-sm font-medium text-primary">
              <Waves className="w-4 h-4 mr-2" />
              Interactive Demo
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Experience the Glass Effect
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Play with the controls to understand how backdrop blur and opacity create the liquid glass aesthetic
            </p>
          </div>

          <InteractiveGlassDemo />
        </div>
      </AnimatedSection>

      {/* Features Section */}
      <AnimatedSection id="features" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-6 text-sm font-medium text-primary">
              <Triangle className="w-4 h-4 mr-2" />
              Core Features
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Design Principles
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built on a foundation of clarity, fluidity, and harmonious interaction
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection
                key={feature.title}
                delay={index * 100}
              >
                <FeatureCard {...feature} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Principles Showcase */}
      <AnimatedSection id="principles" className="relative py-32 px-6 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Visual Harmony
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every element works together to create a cohesive, beautiful experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <GlassCard className="p-8 text-center group hover:shadow-2xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Layers className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Depth</h3>
              <p className="text-muted-foreground">Layered transparency creates spatial relationships</p>
            </GlassCard>

            <GlassCard className="p-8 text-center group hover:shadow-2xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Sparkles className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Clarity</h3>
              <p className="text-muted-foreground">Crystal-clear interfaces maintain readability</p>
            </GlassCard>

            <GlassCard className="p-8 text-center group hover:shadow-2xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Motion</h3>
              <p className="text-muted-foreground">Fluid animations feel natural and responsive</p>
            </GlassCard>
          </div>
        </div>
      </AnimatedSection>

      {/* Call to Action Section */}
      <AnimatedSection id="cta" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <GlassCard intensity="strong" className="p-12 md:p-16 text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-6 text-sm font-medium text-primary">
              <Sparkles className="w-4 h-4 mr-2 animate-glow" />
              Start Building
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Build?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Start creating beautiful, fluid interfaces that users will love. 
              Join the next generation of design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="text-lg px-10 py-6 rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Get Started Today
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-lg px-10 py-6 rounded-xl glass-strong hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                View Examples
              </Button>
            </div>
          </GlassCard>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>© 2025 Liquid Glass Design System. Built with precision and care.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
