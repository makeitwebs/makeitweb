import React from 'react';
import QuoteForm from '../../components/forms/QuoteForm';

export default function QuotePage() {
  return (
    <section className="container max-w-3xl mx-auto text-center px-6 py-16 md:py-24">
      <h1 className="text-6xl md:text-6xl font-bold text-slate-900 text-white tracking-tight">Let's Build Your Next Big Thing</h1>
      <h3 className='mt-4 text-lg text-slate-400 max-w-2xl mx-auto'>Tell us about your project. Our experts will get back to you with a tailored quote to bring your vision to life.</h3>
      <QuoteForm />
    </section>
  );
}
