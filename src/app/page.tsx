'use client';
import { motion } from 'framer-motion';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';
import Hero from '../components/Hero.tsx';
import FeatureCard from '../components/FeatureCard.tsx';
import WhatsAppButton from '../components/WhatsAppButton.tsx';

export default function Home() {
  const features = [
    { title: 'Smart Reminders', description: 'Never miss a task with proactive alerts.', icon: 'bell' },
    { title: 'Calendar Sync', description: 'Seamlessly integrate with Google Calendar.', icon: 'calendar' },
    { title: 'Voice Notes', description: 'Set tasks hands-free with voice commands.', icon: 'mic' },
  ];

  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <Hero />
      <motion.section
        className="py-16 px-4 max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-center text-secondary mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </motion.section>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}