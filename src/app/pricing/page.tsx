'use client';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Pricing() {
  const plans = [
    { name: 'Free', description: 'Basic features for personal use.', cta: 'Get Started' },
    { name: 'Premium', description: 'Unlimited features and support.', cta: 'Subscribe' },
  ];

  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-12">Pricing Plans</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
              <h2 className="text-2xl font-semibold text-primary mb-2">{plan.name}</h2>
              <p className="text-gray-600 mb-4">{plan.description}</p>
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition">
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}