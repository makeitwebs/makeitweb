'use client';
import React, { useState } from 'react';
import { postJSON } from '../../lib/api';
import { QuoteFormData } from '../../types/index';

export default function QuoteForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  
  const [ok, setOk] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOk(null); 

    const formData: QuoteFormData & { formType: 'quote' } = {
      formType: 'quote',
      fullName,
      email,
      company,
      serviceType,
      budget,
      timeline,
      projectDescription,
    };
    
    try {
      await postJSON('/api/form', formData); 
      setOk('Request submitted! We will contact you shortly.');
      setFullName('');
      setEmail('');
      setCompany('');
      setServiceType('');
      setBudget('');
      setTimeline('');
      setProjectDescription('');
      
    } catch (err) {
      setOk('Failed to submit the request. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const serviceOptions = ['Select a service', 'Web Development', 'Mobile App', 'UI/UX Design', 'Consulting'];
  const budgetOptions = ['Select your budget', '$5k - $10k', '$10k - $25k', '$25k - $50k', '$50k+'];
  const timelineOptions = ['Select a timeline', '1-3 Months', '3-6 Months', '6 Months+', 'Flexible'];
  const inputClasses = "w-full p-3 rounded-2xl bg-slate-800 border border-slate-700 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 placeholder-slate-500 text-white transition-colors duration-200";
  const labelClasses = "block text-slate-300 font-semibold mb-2";

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-4xl mx-auto p-8 bg-slate-900 rounded-2xl shadow-2xl border border-slate-800">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="fullName" className={labelClasses}>Full Name</label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClasses}
            placeholder="John Doe"
            required
          />
        </div>
        
        <div>
          <label htmlFor="email" className={labelClasses}>Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
            placeholder="you@company.com"
            required
          />
        </div>
      </div>
      
      <div className="mb-8">
        <label htmlFor="company" className={labelClasses}>Company</label>
        <input
          id="company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className={inputClasses}
          placeholder="Your Company Name"
        />
      </div>

      <h3 className="text-xl font-bold text-white mb-6 pt-4 border-t border-slate-800">Project Details</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div>
          <label htmlFor="serviceType" className="sr-only">Service Type</label>
          <select
            id="serviceType"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className={inputClasses}
            required
          >
            {serviceOptions.map(option => (
              <option key={option} value={option === 'Select a service' ? '' : option} disabled={option === 'Select a service'}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="sr-only">Budget (USD)</label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClasses}
            required
          >
            {budgetOptions.map(option => (
              <option key={option} value={option === 'Select your budget' ? '' : option} disabled={option === 'Select your budget '}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className="sr-only">Timeline</label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={inputClasses}
            required
          >
            {timelineOptions.map(option => (
              <option key={option} value={option === 'Select a timeline' ? '' : option} disabled={option === 'Select a timeline'}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="mb-8">
        <label htmlFor="projectDescription" className={labelClasses}>Project Description</label>
        <textarea
          id="projectDescription"
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          className={`${inputClasses} h-40 resize-none`}
          placeholder="Tell us more about your project goals and requirements..."
          required
        />
      </div>

      <button 
        type="submit" 
        className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-[#256af4] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#256af4]/90 transition-colors shadow-lg shadow-[#256af4]/30"
        disabled={loading}
      >
        <span>Submit Quote Request</span>
        <span className="text-xl">→</span>
        {loading && (
          <svg className="animate-spin h-5 w-5 text-white ml-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
      </button>
      
      {ok && (
        <p className={`mt-4 text-center text-sm font-medium ${ok.includes('Failed') ? 'text-red-400' : 'text-green-400'}`}>
          {ok}
        </p>
      )}
    </form>
  );
}