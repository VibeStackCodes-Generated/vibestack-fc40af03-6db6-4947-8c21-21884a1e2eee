import { motion } from 'framer-motion';
import { Instagram, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const trainers = [
  {
    name: 'Marcus Johnson',
    specialty: 'Strength & Conditioning',
    experience: '12 years',
    certifications: 'CSCS, NSCA-CPT',
    image: 'https://img.vibestack.site/s/male%20fitness%20trainer%20headshot/400/400',
    instagram: '@marcus.iron',
  },
  {
    name: 'Sarah Chen',
    specialty: 'HIIT & Group Fitness',
    experience: '8 years',
    certifications: 'ACE-CPT, CrossFit L3',
    image: 'https://img.vibestack.site/s/female%20fitness%20trainer%20headshot/400/400',
    instagram: '@sarahchen.fit',
  },
  {
    name: 'David Okafor',
    specialty: 'Bodybuilding & Nutrition',
    experience: '15 years',
    certifications: 'IFBB Pro, NASM-CPT',
    image: 'https://img.vibestack.site/s/muscular%20male%20trainer%20portrait/400/400',
    instagram: '@david.okafor',
  },
  {
    name: 'Elena Rodriguez',
    specialty: 'Yoga & Recovery',
    experience: '10 years',
    certifications: 'RYT-500, NASM-CES',
    image: 'https://img.vibestack.site/s/female%20yoga%20instructor%20portrait/400/400',
    instagram: '@elena.flow',
  },
];

export default function TrainersSection() {
  return (
    <section id="trainers" className="py-24 lg:py-32 bg-gradient-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Meet The Team</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mt-3 tracking-tight">
            Elite <span className="text-gradient">Trainers</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Our certified professionals are dedicated to helping you achieve your goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden group">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} - ${trainer.specialty}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-primary text-xs font-semibold">
                      <Award className="w-4 h-4" />
                      {trainer.certifications}
                    </div>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-bold">{trainer.name}</h3>
                  <p className="text-primary text-sm font-semibold mt-1">{trainer.specialty}</p>
                  <p className="text-muted-foreground text-xs mt-1">{trainer.experience} experience</p>
                  <div className="flex items-center gap-2 mt-3 text-muted-foreground hover:text-primary transition-colors">
                    <Instagram className="w-4 h-4" />
                    <span className="text-xs">{trainer.instagram}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
