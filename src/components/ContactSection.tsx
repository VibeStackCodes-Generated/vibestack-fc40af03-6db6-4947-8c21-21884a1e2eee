import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Location',
    value: '742 Iron Street, Downtown',
    detail: 'Los Angeles, CA 90015',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '(213) 555-IRON',
    detail: '(213) 555-4766',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@ironcoregym.com',
    detail: 'We reply within 2 hours',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Fri: 5AM – 11PM',
    detail: 'Sat–Sun: 7AM – 9PM',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-gradient-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Find Us</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mt-3 tracking-tight">
            Visit <span className="text-gradient">IronCore</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
            Located in the heart of Downtown LA. Drop by for a tour anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info) => (
                <Card key={info.label} className="bg-card border-border hover:border-primary/30 transition-colors">
                  <CardContent className="p-5">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-1">{info.label}</h4>
                    <p className="font-bold text-sm">{info.value}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{info.detail}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://maps.google.com/?q=742+Iron+Street+Los+Angeles+CA+90015"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                Get Directions <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden border border-border h-80 lg:h-full min-h-[320px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7152203584424!2d-118.26!3d34.04!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7b85dea2a93%3A0x1ff47c3ceb7dfb42!2sDowntown%20Los%20Angeles!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="IronCore Gym Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
