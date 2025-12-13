import React from 'react';
import ContactForm from '../../components/forms/ContactForm';

import { MdMail, MdOutlinePhoneAndroid } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

interface InfoBlockProps {
  icon: React.ComponentType<any>;
  title: string;
  content: string;
}

const InfoBlock: React.FC<InfoBlockProps> = ({ icon: Icon, title, content }) => (
  <div className="p-6 bg-slate-800 rounded-lg flex items-start space-x-4 shadow-xl">
    <div className="p-3 bg-blue-600 rounded-full flex-shrink-0">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <h3 className="text-sm font-semibold text-gray-400">{title}</h3>
      <p className="text-base text-white mt-1">{content}</p>
    </div>
  </div>
);

export default function ContactPage() {
  return (
    <section className=" min-h-screen py-20 px-4 sm:px-6 lg:px-8">

      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            We're here to help you innovate. Reach out with your questions or project
            ideas, and let's build the future together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          <div>
            <ContactForm />
          </div>

          <div className="space-y-6">

            <InfoBlock
              icon={MdMail}
              title="Email"
              content="contact@techservices.com"
            />

            <InfoBlock
              icon={MdOutlinePhoneAndroid}
              title="Phone"
              content="+1 (555) 123-4567"
            />

            <div className="p-6 bg-slate-800 rounded-lg shadow-xl">
              <div className="flex items-start space-x-4 mb-4">
                <div className="p-3 bg-blue-600 rounded-full flex-shrink-0">
                  <FaMapMarkerAlt className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-400">Address</h3>
                  <p className="text-base text-white mt-1">123 Tech Avenue, Innovation City, 94103</p>
                </div>
              </div>

              <div className="w-full h-48 bg-gray-700/50 rounded-lg mt-4">
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}