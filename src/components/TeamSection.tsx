import { useEffect, useRef, useState } from "react";
import { Users, Linkedin, Github, Mail } from "lucide-react";
import teamMelek from "@/assets/team-melek.jpg";
import teamSamer from "@/assets/team-samer.jpg";

const teamMembers = [
  {
    name: "Samer Kammoun",
    image: teamSamer,
  
  },
  {
     name: "Melek Amor",
    image: teamMelek,
  },
];

const TeamSection = () => {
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
      id="team"
      ref={sectionRef}
      className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-1 gradient-primary" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-16 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            Notre Équipe
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            L'équipe du Projet
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Les développeurs derrière ce mini-projet IoT
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className={`text-center group ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative mb-6">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-card shadow-xl mx-auto group-hover:border-primary/50 transition-all duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                {member.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
