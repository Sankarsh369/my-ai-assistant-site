'use client';
import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { question: 'How do I set up the AI assistant?', answer: 'Simply message our WhatsApp number to get started.' },
    { question: 'Is it free?', answer: 'Yes, with basic features; premium options are available.' },
    { question: 'Can I sync with my calendar?', answer: 'Yes, integrate with Google Calendar easily.' },
  ];

  return (
    <div className="min-h-screen bg-accent">
      <Header />
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-secondary mb-12">Frequently Asked Questions</h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border rounded-lg">
              <button
                className="w-full text-left p-4 bg-white hover:bg-gray-50 flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold">{faq.question}</span>
                <span>{openIndex === index ? '-' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="p-4 bg-gray-50">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}