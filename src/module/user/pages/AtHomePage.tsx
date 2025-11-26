import { Header } from '../components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Clock, Star, CheckCircle } from 'lucide-react';

const homeServices = [
  {
    id: '1',
    category: 'For Women',
    services: [
      'Waxing & Threading',
      'Facials & Clean-ups',
      'Hair Spa & Haircut',
      'Manicure & Pedicure',
      'Body Polishing',
      'Bridal Grooming',
    ],
  },
  {
    id: '2',
    category: 'For Men',
    services: [
      'Haircut & Styling',
      'Beard Grooming',
      'Hair Colouring',
      'Facials',
      'Relaxing Head Massage',
      'Home Grooming Packages',
    ],
  },
];

export function AtHomePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />

      <main className="px-4 py-4 space-y-6">
        {/* Hero Section */}
        <Card className="bg-gradient-to-r from-primary/20 to-primary/10 border-primary/30">
          <CardContent className="p-6 text-center">
            <Home className="w-12 h-12 mx-auto mb-3 text-primary" />
            <CardTitle className="text-xl mb-2">Salon-at-Home Services</CardTitle>
            <p className="text-sm text-muted-foreground mb-4">
              Professional care in your own space. Safe, hygienic, and expert beauty treatments
              delivered to your doorstep.
            </p>
            <Button className="w-full">Book Home Service</Button>
          </CardContent>
        </Card>

        {/* Benefits */}
        <section>
          <h3 className="text-lg font-semibold mb-3">Why Choose At-Home Services?</h3>
          <div className="space-y-2">
            {[
              { icon: CheckCircle, text: 'Verified Professionals' },
              { icon: Star, text: 'High-Quality Products' },
              { icon: Clock, text: 'Flexible Timing' },
              { icon: Home, text: 'Complete Hygiene Standards' },
            ].map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div key={idx} className="flex items-center gap-3 p-3 bg-card rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                  <span className="text-sm">{benefit.text}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Services by Category */}
        {homeServices.map((category) => (
          <section key={category.id}>
            <h3 className="text-lg font-semibold mb-4">{category.category}</h3>
            <div className="grid grid-cols-2 gap-3">
              {category.services.map((service) => (
                <Card
                  key={service}
                  className="cursor-pointer hover:bg-muted transition-colors"
                >
                  <CardContent className="p-4 text-center">
                    <p className="text-sm font-medium">{service}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {/* Book Now CTA */}
        <Card className="bg-primary/10 border-primary/30">
          <CardContent className="p-4 text-center">
            <p className="text-sm font-medium mb-3">
              Ready to experience salon-quality service at home?
            </p>
            <Button className="w-full">Schedule Your Service</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

