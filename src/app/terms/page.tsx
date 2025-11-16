'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Terms() {
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-8">Terms of Service</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          By using our AI assistant, you agree to these terms. Please review them carefully to understand your rights
          and obligations.
        </p>
      </section>
      <Footer />
    </div>
  );
}