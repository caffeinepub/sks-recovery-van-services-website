import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { useGetAllContent } from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const { data: content } = useGetAllContent();
  const contactInfo = content?.contactInfo;

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Contact Us</h2>
          <p className="text-lg text-muted-foreground">
            Get in touch with us for immediate assistance or inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Phone</h3>
                    <a
                      href={`tel:${contactInfo?.phoneNumber || '8919443300'}`}
                      className="text-muted-foreground hover:text-primary transition-colors text-lg"
                    >
                      {contactInfo?.phoneNumber || '8919443300'}
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">Available 24/7</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Address</h3>
                    <p className="text-muted-foreground">
                      {contactInfo?.address || 'Vijayawada, Andhra Pradesh'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Business Hours</h3>
                    <p className="text-muted-foreground">
                      {contactInfo?.businessHours || '24/7 Emergency Service'}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Always ready to help</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="pt-4">
              <a href="tel:8919443300">
                <Button size="lg" className="w-full gap-2">
                  <Phone className="h-5 w-5" />
                  Call Now for Immediate Assistance
                </Button>
              </a>
            </div>
          </div>

          {/* Google Maps */}
          <div className="h-full min-h-[500px]">
            <Card className="h-full">
              <CardContent className="p-0 h-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122111.87583333333!2d80.6194509!3d16.5005889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35eff9482d944b%3A0xd5c5e93e8c7e3a8!2sVijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '500px', borderRadius: '0.75rem' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SKS Recovery Van Services Location"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
