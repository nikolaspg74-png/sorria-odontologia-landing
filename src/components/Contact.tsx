import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      value: "(11) 94678-2393",
      link: "tel:11946782393",
    },
    {
      icon: Mail,
      title: "WhatsApp",
      value: "(11) 94678-2393",
      link: "https://wa.me/5511946782393",
    },
    {
      icon: MapPin,
      title: "Endereço",
      value: "Rua Oscar de Paula Xavier 81, Peabiru-PR, 87250-000",
      link: "https://maps.google.com/?q=Rua+Oscar+de+Paula+Xavier+81+Peabiru+PR",
    },
    {
      icon: Clock,
      title: "Horário",
      value: "Seg-Sex: 8h às 18h | Sáb: 8h às 12h",
    },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-muted-foreground">
            Estamos prontos para atender você e cuidar do seu sorriso
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contactInfo.map((info, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border/50"
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-foreground">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {info.value}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button
            size="lg"
            onClick={() => window.open("https://wa.me/5511946782393", "_blank")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all text-lg h-14"
          >
            <Phone className="w-5 h-5 mr-2" />
            Agende sua Consulta pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};
