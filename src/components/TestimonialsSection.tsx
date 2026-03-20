import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    name: 'James Mitchell',
    role: 'Lost 45 lbs in 6 months',
    image: 'https://img.vibestack.site/s/fit%20man%20smiling%20headshot/200/200',
    text: "IronCore completely changed my life. The trainers pushed me beyond what I thought was possible. I've never felt stronger or more confident.",
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Marathon runner',
    image: 'https://img.vibestack.site/s/athletic%20woman%20smiling%20headshot/200/200',
    text: "The group classes are incredible — the energy is unmatched. I went from barely running a mile to completing my first marathon in under 4 hours.",
    rating: 5,
  },
  {
    name: 'Carlos Mendez',
    role: 'Gained 20 lbs muscle',
    image: 'https://img.vibestack.site/s/muscular%20man%20smiling%20headshot/200/200',
    text: "Best gym I've ever been to. The equipment is top-notch, the community is supportive, and my personal trainer David helped me gain 20 lbs of lean muscle.",
    rating: 5,
  },
  {
    name: 'Amanda Foster',
    role: 'Yoga enthusiast',
    image: 'https://img.vibestack.site/s/woman%20yoga%20peaceful%20headshot/200/200',
    text: "I came for the weights but stayed for the yoga and recovery programs. Elena's classes are transformative. The sauna and cold plunge are game-changers.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Success Stories</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mt-3 tracking-tight">
            Real <span className="text-gradient">Results</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Don't just take our word for it — hear from members who transformed their lives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="bg-card border-border hover:border-primary/30 transition-all duration-300 h-full">
                <CardContent className="p-6 lg:p-8">
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/90 leading-relaxed mb-6">"{testimonial.text}"</p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                      loading="lazy"
                    />
                    <div>
                      <div className="font-bold text-sm">{testimonial.name}</div>
                      <div className="text-primary text-xs font-semibold">{testimonial.role}</div>
                    </div>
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
