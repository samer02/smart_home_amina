import { Cpu, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Cpu className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">
              IoT Smart Control System
            </span>
          </div>

          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Fait avec <Heart className="w-4 h-4 text-primary fill-primary" /> par l'équipe du projet
          </p>

          <p className="text-sm text-muted-foreground">
            © 2025 Mini-Projet IoT
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
