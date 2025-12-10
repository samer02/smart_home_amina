import { useEffect, useRef, useState } from "react";
import { Home, Lightbulb, Wind, WashingMachine, Blinds } from "lucide-react";
import smartRoomImage from "@/assets/smart-room.png";

const SmartRoomSection = () => {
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
      id="smart-room"
      ref={sectionRef}
      className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-12 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Home className="w-4 h-4" />
            Notre Environnement
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Smart Room Simulée
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Nous avons créé cette chambre virtuelle pour simuler notre environnement IoT. 
            Sans câblage physique complexe, cette simulation permet de démontrer le contrôle 
            intelligent des équipements : lampe, climatiseur, machine à laver et fenêtre.
          </p>
        </div>

        <div
          className={`relative ${
            isVisible ? "animate-fade-up-delay-2" : "opacity-0"
          }`}
        >
          {/* Room Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
            <img
              src={smartRoomImage}
              alt="Smart Room - Chambre intelligente simulée"
              className="w-full h-auto"
            />
            
            {/* Overlay indicators */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Lamp indicator */}
              <div className="absolute top-[25%] left-[18%] flex items-center gap-2 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                  <Lightbulb className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="hidden md:block px-2 py-1 rounded bg-card/90 text-xs font-medium text-foreground shadow">
                  Lampe IoT
                </span>
              </div>
              
              {/* AC indicator */}
              <div className="absolute top-[15%] right-[8%] flex items-center gap-2 animate-pulse" style={{ animationDelay: "0.5s" }}>
                <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                  <Wind className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="hidden md:block px-2 py-1 rounded bg-card/90 text-xs font-medium text-foreground shadow">
                  Climatiseur
                </span>
              </div>
              
              {/* Washing machine indicator */}
              <div className="absolute bottom-[25%] right-[12%] flex items-center gap-2 animate-pulse" style={{ animationDelay: "1s" }}>
                <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                  <WashingMachine className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="hidden md:block px-2 py-1 rounded bg-card/90 text-xs font-medium text-foreground shadow">
                  Machine à laver
                </span>
              </div>
              
              {/* Window indicator */}
              <div className="absolute top-[22%] left-[42%] flex items-center gap-2 animate-pulse" style={{ animationDelay: "1.5s" }}>
                <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center shadow-glow">
                  <Blinds className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="hidden md:block px-2 py-1 rounded bg-card/90 text-xs font-medium text-foreground shadow">
                  Fenêtre
                </span>
              </div>
            </div>
          </div>

          {/* Features below image */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {[
              { icon: <Lightbulb className="w-5 h-5" />, title: "Éclairage", desc: "Contrôle ON/OFF" },
              { icon: <Wind className="w-5 h-5" />, title: "Climatisation", desc: "Gestion température" },
              { icon: <WashingMachine className="w-5 h-5" />, title: "Électroménager", desc: "Contrôle à distance" },
              { icon: <Blinds className="w-5 h-5" />, title: "Fenêtre", desc: "Stores automatiques" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartRoomSection;
