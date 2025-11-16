'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-8">Contact Us</h1>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-2 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-2 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-2 border rounded-lg h-32"
          />
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90">
            Send Message
          </button>
        </form>
      </section>
      <Footer />
    </div>
  );
}