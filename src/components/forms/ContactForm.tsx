'use client';
import React, { useState } from 'react';
import { postJSON } from '../../lib/api';
import { ContactFormData } from '../../types/index';

const inputClasses = "w-full p-4 rounded-2xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:ring-blue-500 focus:border-blue-500 outline-none";

export default function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ok, setOk] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const formData: ContactFormData & { formType: 'contact' } = {
        formType: 'contact',
        fullName,
        workEmail,
        subject,
        message,
      };
      
      await postJSON('/api/form', formData); 
      setOk('Message sent!');
      setFullName('');
      setWorkEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setOk('Failed to send');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 bg-slate-900 rounded-2xl space-y-6">
      
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClasses}
            placeholder="Enter your full name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
          <input
            type="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            className={inputClasses}
            placeholder="Enter your work email"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={inputClasses}
          placeholder="What can we help you with?"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className={`${inputClasses} resize-none`}
          placeholder="Type your message here..."
          required
        />
      </div>

      <button 
        type="submit" 
        className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-[#256af4] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#256af4]/90 transition-colors shadow-lg shadow-[#256af4]/30"
      >
        Send Message
      </button>

      {ok && <p className={`mt-3 text-center text-sm ${ok === 'Message sent!' ? 'text-green-400' : 'text-red-400'}`}>{ok}</p>}
    </form>
  );
}