import { ChevronDown, Wifi, Smartphone, Radio } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/10 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Floating Icons */}
        <div className="hidden md:block">
          <div className="absolute top-20 left-20 animate-float">
            <div className="w-14 h-14 rounded-xl bg-card shadow-lg flex items-center justify-center">
              <Wifi className="w-7 h-7 text-primary" />
            </div>
          </div>
          <div className="absolute top-40 right-32 animate-float" style={{ animationDelay: "0.5s" }}>
            <div className="w-12 h-12 rounded-xl bg-card shadow-lg flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="absolute bottom-40 left-32 animate-float" style={{ animationDelay: "1s" }}>
            <div className="w-16 h-16 rounded-xl bg-card shadow-lg flex items-center justify-center">
              <Radio className="w-8 h-8 text-primary" />
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Mini-Projet IoT
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            IoT Smart Control System
            <span className="block gradient-text mt-2">Angular, RFID & Mobile App</span>
          </h1>

          <p className="animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Présentation du mini-projet démontrant la communication temps réel entre IoT, 
            Application Mobile et technologie RFID.
          </p>

          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#angular"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-primary text-primary-foreground font-semibold shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-105"
            >
              Voir les Démos
              <ChevronDown className="w-5 h-5" />
            </a>
            <a
              href="#architecture"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-card border border-border text-foreground font-semibold hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              Architecture Technique
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
