import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import PlansSection from '@/components/PlansSection';
import TrainersSection from '@/components/TrainersSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ScheduleSection from '@/components/ScheduleSection';
import SignupSection from '@/components/SignupSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PlansSection />
      <TrainersSection />
      <ScheduleSection />
      <TestimonialsSection />
      <SignupSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
