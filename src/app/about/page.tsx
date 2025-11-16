'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-8">About Us</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          We are dedicated to revolutionizing productivity with AI-powered assistance on WhatsApp. Our mission is to
          simplify task management and scheduling for everyone, using cutting-edge technology.
        </p>
      </section>
      <Footer />
    </div>
  );
}