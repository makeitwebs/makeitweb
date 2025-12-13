export interface IProject {
  id: string;
  title: string;
  summary: string;
  image: string;
  tags?: string[];
  stats?: string[];
}

export interface IFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface QuoteFormData {
  fullName: string;
  email: string;
  company: string;
  serviceType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
}

export interface ContactFormData {
  fullName: string;
  workEmail: string;
  subject: string;
  message: string;
}

export type FormType = 'quote' | 'contact';

export type EmailRequestData = (QuoteFormData & { formType: 'quote' }) | (ContactFormData & { formType: 'contact' });

export interface ApiResponse {
  success: boolean;
  message: string;
  error?: string;
}
