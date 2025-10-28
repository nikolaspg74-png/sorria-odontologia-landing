import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";
import smileImage from "@/assets/smile.jpg";

export const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                ✨ Seu sorriso é nossa missão
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Sorria com
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Confiança
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl">
              Clínica odontológica moderna em Peabiru-PR. Atendimento humanizado com tecnologia de ponta para cuidar do seu sorriso.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all text-lg h-14"
              >
                <Phone className="w-5 h-5 mr-2" />
                Agendar Consulta
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-primary text-primary hover:bg-primary/10 text-lg h-14"
              >
                <MapPin className="w-5 h-5 mr-2" />
                Ver Localização
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-border/50">
              <div>
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">5000+</div>
                <div className="text-sm text-muted-foreground">Pacientes Atendidos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">12</div>
                <div className="text-sm text-muted-foreground">Especialidades</div>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] animate-fade-in-delayed">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-3xl" />
            <img
              src={smileImage}
              alt="Sorriso saudável"
              className="relative rounded-3xl shadow-2xl object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
