import { Phone, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetAllContent } from '../hooks/useQueries';

export default function Hero() {
  const { data: content } = useGetAllContent();

  const scrollToRequestForm = () => {
    const element = document.getElementById('request-tow');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/recovery-van-hero.dim_800x600.jpg"
          alt="Recovery Van"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <p className="text-sm font-semibold text-primary">
              {content?.homepage.tagline || 'Reliable Towing Services in Vijayawada'}
            </p>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            {content?.homepage.heroSectionTitle || 'Fast and Safe Vehicle Recovery'}
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            {content?.homepage.heroSectionDescription ||
              'We provide professional towing and recovery services throughout Vijayawada and surrounding areas. Available 24/7 for emergencies and scheduled transport.'}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="text-lg px-8 py-6" onClick={scrollToRequestForm}>
              Request a Tow
            </Button>
            <a href="tel:8919443300">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 w-full sm:w-auto gap-2">
                <Phone className="h-5 w-5" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg border border-border">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="font-semibold text-foreground">24/7 Service</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg border border-border">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Call Us</p>
                <p className="font-semibold text-foreground">8919443300</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg border border-border">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-semibold text-foreground">Vijayawada, AP</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
