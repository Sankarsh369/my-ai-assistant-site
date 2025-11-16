'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-8">Privacy Policy</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-6">
          We prioritize your privacy. Your data is encrypted and used only to enhance your experience with our AI
          assistant. Read more about our data practices here.
        </p>
      </section>
      <Footer />
    </div>
  );
}