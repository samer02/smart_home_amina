import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoSectionProps {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  icon: React.ReactNode;
  reverse?: boolean;
}

const VideoSection = ({
  id,
  title,
  description,
  videoUrl,
  icon,
  reverse = false,
}: VideoSectionProps) => {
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
      id={id}
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div
          className={`flex flex-col ${
            reverse ? "lg:flex-row-reverse" : "lg:flex-row"
          } gap-12 lg:gap-20 items-center`}
        >
          {/* Content */}
          <div
            className={`flex-1 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-glow">
              {icon}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>

          {/* Video */}
          <div
            className={`flex-1 w-full ${
              isVisible ? "animate-fade-up-delay-2" : "opacity-0"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden bg-card shadow-xl border border-border group">
              <div className="aspect-video">
                <video
                  className="w-full h-full object-cover"
                  controls
                  preload="metadata"
                  poster=""
                >
                  <source src={videoUrl} type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture vidéo.
                </video>
              </div>
              {/* Decorative gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
