import { motion } from 'framer-motion';
import { Dumbbell, Users, Target, Zap, Heart, Trophy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'State-of-the-art free weights, machines, and functional training zones designed for all levels.',
    image: 'https://img.vibestack.site/s/strength%20training%20barbell/600/400',
  },
  {
    icon: Target,
    title: 'Personal Training',
    description: 'One-on-one coaching with certified trainers who build custom programs for your goals.',
    image: 'https://img.vibestack.site/s/personal%20trainer%20coaching/600/400',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'High-energy HIIT, spin, yoga, and boxing classes that keep you motivated and accountable.',
    image: 'https://img.vibestack.site/s/group%20fitness%20class%20energy/600/400',
  },
  {
    icon: Zap,
    title: 'HIIT & Cardio',
    description: 'Burn fat and build endurance with our heart-pumping cardio zone and interval programs.',
    image: 'https://img.vibestack.site/s/hiit%20workout%20intense/600/400',
  },
  {
    icon: Heart,
    title: 'Recovery & Wellness',
    description: 'Sauna, cold plunge, massage therapy, and stretching areas for optimal recovery.',
    image: 'https://img.vibestack.site/s/sauna%20wellness%20recovery/600/400',
  },
  {
    icon: Trophy,
    title: 'Competition Prep',
    description: 'Specialized programs for bodybuilding, powerlifting, and athletic competition prep.',
    image: 'https://img.vibestack.site/s/bodybuilding%20competition%20stage/600/400',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gradient-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">What We Offer</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mt-3 tracking-tight">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Everything you need to transform your body and mind, all under one roof.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden group cursor-pointer h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold uppercase tracking-wide mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
