'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaWhatsapp, FaComments } from 'react-icons/fa';
import { OPEN_CHAT_EVENT } from './ChatWidget';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center">
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Your Personal AI Assistant</h1>
          <p className="text-lg md:text-xl mb-6">Manage tasks, reminders, and calendars with a simple chat.</p>
          <div className="flex flex-col sm:flex-row items-center md:items-start gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))}
              className="inline-flex items-center bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              <FaComments className="mr-2" /> Start Chatting Now
            </button>
            <a
              href="https://wa.me/919014936902"
              className="inline-flex items-center text-white/90 hover:text-white text-sm font-medium underline underline-offset-2"
            >
              <FaWhatsapp className="mr-1.5" /> or message us on WhatsApp
            </a>
          </div>
        </motion.div>
        <motion.div
          className="md:w-1/2 mt-8 md:mt-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/images/hero-chat.avif"
            alt="WhatsApp Chat Demo"
            width={500}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}