import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SmartRoomSection from "@/components/SmartRoomSection";
import VideoSection from "@/components/VideoSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import ConclusionSection from "@/components/ConclusionSection";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";
import { Monitor, Smartphone, Radio, Play } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SmartRoomSection />

        <VideoSection
          id="angular"
          title="Commande IoT avec Angular"
          description="Interface Angular permettant de contrôler des équipements IoT (ex: lampe ON/OFF) en temps réel via Firebase. L'interface offre une expérience utilisateur fluide avec mise à jour instantanée de l'état des appareils connectés."
          videoUrl="https://res.cloudinary.com/db4svrloc/video/upload/v1764931626/Iot_-_Google_Chrome_2025-12-05_10-24-27_thxufn.mp4"
          icon={<Monitor className="w-7 h-7 text-primary-foreground" />}
        />

        <VideoSection
          id="mobile"
          title="Application Mobile Hybrid"
          description="Démonstration de l'application mobile développée avec Flutter. L'app est connectée au même backend Firebase, permettant le contrôle et le monitoring des équipements IoT depuis n'importe où."
          videoUrl="https://res.cloudinary.com/db4svrloc/video/upload/v1764931886/Diaporama_PowerPoint_-_presentation.pptx_2025-12-05_11-22-24_qc3eyw.mp4"
          icon={<Smartphone className="w-7 h-7 text-primary-foreground" />}
          reverse
        />

        <VideoSection
          id="rfid"
          title="Écriture dans un Tag RFID"
          description="Démonstration de la programmation d'un tag RFID/NFC contenant les données d'identification. Cette étape montre comment écrire des informations sur le tag qui seront ensuite lues par le système."
          videoUrl="https://res.cloudinary.com/db4svrloc/video/upload/v1764932230/VID_20251205_103704_ckggex.mp4"
          icon={<Radio className="w-7 h-7 text-primary-foreground" />}
        />

        <VideoSection
          id="demo"
          title="Démo complète – Tag RFID + Lecteur + Interface Angular"
          description="Exemple complet montrant la lecture du tag via un lecteur RFID, la transmission des données vers Firebase, et l'affichage instantané dans l'interface Angular. Le flux de bout en bout démontre la puissance de l'architecture temps réel."
          videoUrl="https://res.cloudinary.com/db4svrloc/video/upload/v1764932072/Diaporama_PowerPoint_-_Nouveau_Pr%C3%A9sentation_Microsoft_PowerPoint.pptx_2025-12-05_11-33-03_e1df4i.mp4"
          icon={<Play className="w-7 h-7 text-primary-foreground" />}
          reverse
        />

        <ArchitectureSection />
        <ConclusionSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
