import { Card } from "@/components/ui/card";
import dentistImage from "@/assets/dentist.jpg";
import dentist1Image from "@/assets/dentist1.jpg";
import dentist2Image from "@/assets/dentist2.jpg";

const team = [
  {
    name: "Dr. Eduardo Baptista",
    specialty: "Ortodontia e Implantodontia",
    image: dentistImage,
  },
  {
    name: "Dra. Gabriele Rocha",
    specialty: "Periodontia e Cirurgia Oral",
    image: dentist1Image,
  },
  {
    name: "Dr. Ronald Araujo",
    specialty: "Endodontia e Estética Dental",
    image: dentist2Image,
  },
];

export const Team = () => {
  return (
    <section id="team" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nossa Equipe
          </h2>
          <p className="text-lg text-muted-foreground">
            Profissionais qualificados e dedicados ao seu bem-estar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border/50"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {member.name}
                </h3>
                <p className="text-primary font-medium">
                  {member.specialty}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
