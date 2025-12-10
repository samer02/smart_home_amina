import { useEffect, useRef, useState } from "react";
import { CheckCircle, Zap, Shield, Gauge } from "lucide-react";

const benefits = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Communication Temps Réel",
    description: "Synchronisation instantanée entre tous les appareils",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Sécurité RFID",
    description: "Authentification par tags NFC/RFID",
  },
  {
    icon: <Gauge className="w-5 h-5" />,
    title: "Multi-plateforme",
    description: "Web, Mobile et IoT unifiés",
  },
];

const technologies = [
  "Angular",
  "Firebase",
  "Flutter",
  "ESP32",
  "RFID/NFC",
  "TypeScript",
  "HTML/CSS",
];

const ConclusionSection = () => {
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
    <section id="conclusion" ref={sectionRef} className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <CheckCircle className="w-4 h-4" />
            Conclusion
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Résumé du Projet
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un système IoT complet démontrant l'intégration harmonieuse entre 
            technologies web, mobile et matérielles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Benefits */}
          <div
            className={`${isVisible ? "animate-fade-up-delay-1" : "opacity-0"}`}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Bénéfices Clés
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {benefit.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div
            className={`${isVisible ? "animate-fade-up-delay-2" : "opacity-0"}`}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Technologies Utilisées
            </h3>
            <div className="flex flex-wrap gap-3 mb-8">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-primary/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ConclusionSection;
