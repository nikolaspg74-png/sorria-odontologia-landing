import unimedLogo from "@/assets/unimed.webp";
import amilLogo from "@/assets/amil.png";
import bradescoLogo from "@/assets/bradesco.png";
import odontoprevLogo from "@/assets/odontoprev.jpg";

const insurancePartners = [
  { name: "Unimed Odonto", logo: unimedLogo },
  { name: "Amil Dental", logo: amilLogo },
  { name: "Bradesco Dental", logo: bradescoLogo },
  { name: "OdontoPrev", logo: odontoprevLogo },
];

export const Insurance = () => {
  return (
    <section id="insurance" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Convênios Aceitos
          </h2>
          <p className="text-lg text-muted-foreground">
            Trabalhamos com os principais planos odontológicos do mercado
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {insurancePartners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-card rounded-xl border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Não encontrou seu convênio? Entre em contato conosco!
          </p>
        </div>
      </div>
    </section>
  );
};
