import { useEffect, useRef, useState } from "react";
import {
  Monitor,
  Smartphone,
  Database,
  Radio,
  Cpu,
  ArrowRight,
  Zap,
} from "lucide-react";

const architectureItems = [
  {
    icon: <Monitor className="w-6 h-6" />,
    title: "Angular UI",
    description: "Interface web temps réel",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile App",
    description: "Flutter",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Firebase Realtime DB",
    description: "Base de données temps réel",
  },
  {
    icon: <Radio className="w-6 h-6" />,
    title: "RFID Reader",
    description: "Lecteur NFC/RFID",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "ESP32",
    description: "Microcontrôleur IoT",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Temps Réel",
    description: "Communication instantanée",
  },
];

const ArchitectureSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-16 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Cpu className="w-4 h-4" />
            Architecture Technique
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comment ça fonctionne ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vue d'ensemble de l'architecture et des technologies utilisées
          </p>
        </div>

        {/* Architecture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {architectureItems.map((item, index) => (
            <div
              key={item.title}
              className={`p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Flow Diagram */}
        <div
          className={`bg-card rounded-2xl border border-border p-8 ${
            isVisible ? "animate-fade-up-delay-3" : "opacity-0"
          }`}
        >
          <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
            Flux de Communication
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2 flex-wrap">
            {[
              { icon: <Radio className="w-5 h-5" />, label: "Tag RFID" },
              { icon: <Cpu className="w-5 h-5" />, label: "ESP32" },
              { icon: <Database className="w-5 h-5" />, label: "Firebase" },
              { icon: <Monitor className="w-5 h-5" />, label: "Angular" },
              { icon: <Smartphone className="w-5 h-5" />, label: "Mobile" },
            ].map((item, index, arr) => (
              <div key={item.label} className="flex items-center gap-2 md:gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground shadow-glow">
                    {item.icon}
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
                {index < arr.length - 1 && (
                  <ArrowRight className="w-6 h-6 text-primary hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
