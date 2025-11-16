'use client';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Home() {
  const features = [
    { title: 'Smart Reminders', description: 'Get proactive alerts for tasks.', icon: 'bell' },
    { title: 'Calendar Sync', description: 'Sync with Google Calendar seamlessly.', icon: 'calendar' },
    { title: 'Voice Commands', description: 'Hands-free task management.', icon: 'mic' },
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
        <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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