import { Truck, Wrench, Clock, Shield, Car, Phone, LucideIcon } from 'lucide-react';
import { useGetAllServices } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ServiceWithIcon {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

export default function Services() {
  const { data: services, isLoading } = useGetAllServices();

  // Default services if backend doesn't have any
  const defaultServices: ServiceWithIcon[] = [
    {
      id: '1',
      name: 'Emergency Towing',
      description: '24/7 emergency towing services for breakdowns, accidents, and roadside emergencies.',
      icon: Truck,
    },
    {
      id: '2',
      name: 'Vehicle Recovery',
      description: 'Safe recovery of vehicles from difficult situations including ditches and accidents.',
      icon: Wrench,
    },
    {
      id: '3',
      name: 'Roadside Assistance',
      description: 'Quick roadside help including jump starts, tire changes, and fuel delivery.',
      icon: Shield,
    },
    {
      id: '4',
      name: 'Long Distance Towing',
      description: 'Reliable long-distance vehicle transport across Andhra Pradesh.',
      icon: Car,
    },
    {
      id: '5',
      name: 'Scheduled Transport',
      description: 'Pre-planned vehicle transportation for relocations and dealerships.',
      icon: Clock,
    },
    {
      id: '6',
      name: '24/7 Support',
      description: 'Round-the-clock customer support and dispatch services.',
      icon: Phone,
    },
  ];

  const getIcon = (index: number): LucideIcon => {
    const icons: LucideIcon[] = [Truck, Wrench, Shield, Car, Clock, Phone];
    return icons[index % icons.length];
  };

  // Map backend services to include icons
  const displayServices: ServiceWithIcon[] = services && services.length > 0 
    ? services.map((service, index) => ({
        ...service,
        icon: getIcon(index),
      }))
    : defaultServices;

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive towing and recovery solutions for all your vehicle needs
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-12 w-12 bg-muted rounded-lg mb-4" />
                  <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-full" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card
                  key={service.id}
                  className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
