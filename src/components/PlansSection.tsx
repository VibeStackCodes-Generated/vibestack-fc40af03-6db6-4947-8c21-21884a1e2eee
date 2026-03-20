import { motion } from 'framer-motion';
import { Check, Star, Flame } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const plans = [
  {
    name: 'Starter',
    price: 29,
    period: '/month',
    description: 'Perfect for beginners ready to start their fitness journey.',
    features: [
      'Full gym access (6AM–10PM)',
      'Locker room & showers',
      'Free fitness assessment',
      'Access to cardio zone',
      'Mobile app access',
    ],
    popular: false,
    icon: Star,
  },
  {
    name: 'Pro',
    price: 59,
    period: '/month',
    description: 'Our most popular plan for serious fitness enthusiasts.',
    features: [
      '24/7 unlimited gym access',
      'All group classes included',
      '2 personal training sessions/mo',
      'Recovery zone access',
      'Nutrition consultation',
      'Guest passes (2/month)',
      'Priority equipment booking',
    ],
    popular: true,
    icon: Flame,
  },
  {
    name: 'Elite',
    price: 99,
    period: '/month',
    description: 'The ultimate package for those who demand the best.',
    features: [
      'Everything in Pro',
      'Unlimited personal training',
      'Custom meal plans',
      'Sauna & cold plunge access',
      'Competition prep coaching',
      'Private locker',
      'Exclusive member events',
      'Bring a friend anytime',
    ],
    popular: false,
    icon: Trophy,
  },
];

import { Trophy } from 'lucide-react';

export default function PlansSection() {
  return (
    <section id="plans" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(16_100%_50%_/_0.05)_0%,_transparent_70%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Pricing</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mt-3 tracking-tight">
            Membership <span className="text-gradient">Plans</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Flexible plans designed to fit your goals and budget. All plans include a 7-day free trial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Card
                className={`relative h-full flex flex-col ${
                  plan.popular
                    ? 'border-primary bg-primary/5 shadow-[0_0_40px_hsl(16_100%_50%_/_0.15)]'
                    : 'bg-card border-border hover:border-primary/30'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-fire text-white font-bold uppercase tracking-wider px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-4 pt-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${plan.popular ? 'bg-primary/20' : 'bg-secondary'}`}>
                      <plan.icon className={`w-5 h-5 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-wide">{plan.name}</h3>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black">${plan.price}</span>
                    <span className="text-muted-foreground text-lg">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full mt-8 uppercase tracking-wider font-bold py-6 ${
                      plan.popular
                        ? 'bg-gradient-fire hover:opacity-90'
                        : 'bg-secondary hover:bg-secondary/80 text-foreground'
                    } transition-all`}
                    asChild
                  >
                    <a href="#signup">Start Free Trial</a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
