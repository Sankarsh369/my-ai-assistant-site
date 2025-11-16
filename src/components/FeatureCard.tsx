'use client';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';
import { FaBell, FaCalendar, FaMicrophone, FaList } from 'react-icons/fa';

const icons: { [key: string]: IconType } = {
  bell: FaBell,
  calendar: FaCalendar,
  mic: FaMicrophone,
  list: FaList,
};

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  const Icon = icons[icon];

  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Icon className="text-primary text-3xl mb-4" />
      <h3 className="text-xl font-semibold text-secondary mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}