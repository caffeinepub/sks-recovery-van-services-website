import { Award, Users, MapPin, Shield } from 'lucide-react';
import { useGetAllContent } from '../hooks/useQueries';

export default function About() {
  const { data: content } = useGetAllContent();
  const aboutUs = content?.aboutUs;

  const features = [
    {
      icon: Award,
      title: 'Experience',
      description: aboutUs?.experience || 'Over 10 years of experience in towing and vehicle recovery services.',
    },
    {
      icon: Shield,
      title: 'Reliable Service',
      description: 'Professional and trustworthy towing services you can count on.',
    },
    {
      icon: MapPin,
      title: 'Service Area',
      description: aboutUs?.serviceArea || 'Vijayawada and surrounding areas in Andhra Pradesh.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Trained professionals dedicated to customer safety and satisfaction.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About {aboutUs?.companyName || 'SKS Recovery Van Services'}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {aboutUs?.missionStatement ||
              'To provide reliable and efficient towing services in Vijayawada, ensuring customer safety and satisfaction.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow"
            >
              <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
