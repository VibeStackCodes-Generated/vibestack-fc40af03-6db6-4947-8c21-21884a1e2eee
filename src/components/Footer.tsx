import { Dumbbell, Instagram, Facebook, Youtube, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 group">
              <Dumbbell className="w-7 h-7 text-primary" />
              <span className="text-lg font-black uppercase tracking-wider">Iron<span className="text-primary">Core</span></span>
            </a>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
              Forging strength, building community, transforming lives since 2015.
            </p>
            <div className="flex items-center gap-3 mt-4">
              {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Services', 'Plans', 'Schedule', 'Trainers'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-2">
              {['FAQ', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Mon – Fri: 5:00 AM – 11:00 PM</li>
              <li>Saturday: 7:00 AM – 9:00 PM</li>
              <li>Sunday: 7:00 AM – 9:00 PM</li>
              <li className="text-primary font-semibold pt-1">Pro & Elite: 24/7 Access</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 IronCore Gym. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            742 Iron Street, Downtown Los Angeles, CA 90015
          </p>
        </div>
      </div>
    </footer>
  );
}
