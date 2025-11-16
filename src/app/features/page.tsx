'use client';
import { motion } from 'framer-motion';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import FeatureCard from '../../components/FeatureCard';

export default function Features() {
  const features = [
    { title: 'Smart Reminders', description: 'Set recurring or one-time alerts with ease.', icon: 'bell' },
    { title: 'Calendar Sync', description: 'Integrate with your Google Calendar.', icon: 'calendar' },
    { title: 'Voice Commands', description: 'Manage tasks hands-free.', icon: 'mic' },
    { title: 'Task Lists', description: 'Organize tasks with customizable lists.', icon: 'list' },
  ];

  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <motion.section
        className="py-16 px-4 max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-12">Explore Our Features</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </motion.section>
      <Footer />
    </div>
  );
}