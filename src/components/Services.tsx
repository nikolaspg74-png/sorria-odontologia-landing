import { Card } from "@/components/ui/card";

const services = [
  {
    emoji: "🦷",
    title: "Limpeza e Profilaxia",
    description: "Remoção de tártaro, placa bacteriana e manchas superficiais, deixando o sorriso mais saudável e prevenindo cáries e gengivite.",
  },
  {
    emoji: "😁",
    title: "Clareamento Dental",
    description: "Tratamento estético que devolve o brilho e a cor natural dos dentes, com resultados visíveis logo nas primeiras sessões.",
  },
  {
    emoji: "🪥",
    title: "Restaurações Estéticas",
    description: "Correção de cáries ou pequenos danos nos dentes usando materiais que imitam a cor natural, mantendo a estética do sorriso.",
  },
  {
    emoji: "👶",
    title: "Odontopediatria",
    description: "Atendimento especializado para crianças, com foco em prevenção e cuidado desde os primeiros dentinhos.",
  },
  {
    emoji: "🦷",
    title: "Ortodontia (Aparelhos)",
    description: "Correção do alinhamento dos dentes e da mordida, com opções de aparelhos fixos, móveis ou estéticos (invisíveis).",
  },
  {
    emoji: "😬",
    title: "Implantes Dentários",
    description: "Substituição de dentes perdidos por estruturas fixas e seguras, devolvendo a função mastigatória e a estética.",
  },
  {
    emoji: "🦷",
    title: "Próteses Dentárias",
    description: "Reabilitação de dentes ausentes com próteses fixas, removíveis ou sobre implantes, restaurando o sorriso e a mastigação.",
  },
  {
    emoji: "😷",
    title: "Cirurgias Orais",
    description: "Extrações, enxertos e outros procedimentos realizados com segurança e cuidado, sempre com acompanhamento profissional.",
  },
  {
    emoji: "🩺",
    title: "Endodontia (Canal)",
    description: "Tratamento da parte interna do dente para eliminar infecções e preservar a estrutura natural sempre que possível.",
  },
  {
    emoji: "💋",
    title: "Harmonização Orofacial",
    description: "Procedimentos estéticos como botox e preenchimentos faciais para realçar a harmonia do rosto e do sorriso.",
  },
  {
    emoji: "🪞",
    title: "Estética Dental",
    description: "Lentes e facetas de porcelana para transformar o sorriso com naturalidade e alta durabilidade.",
  },
  {
    emoji: "🧩",
    title: "Periodontia",
    description: "Tratamentos que cuidam da gengiva e do suporte dos dentes, prevenindo a perda dentária e melhorando a saúde bucal.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-muted-foreground">
            Oferecemos uma gama completa de tratamentos odontológicos para cuidar do seu sorriso com excelência
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border/50"
            >
              <div className="text-5xl mb-4">{service.emoji}</div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
