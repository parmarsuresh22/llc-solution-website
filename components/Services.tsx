
import React from 'react';
import { ChartBarIcon, ChatBubbleBottomCenterTextIcon, EnvelopeIcon, CakeIcon, EnvelopeOpenIcon, BellAlertIcon, QuestionMarkCircleIcon } from './Icons';

const businessServices = [
  {
    icon: <ChartBarIcon />,
    title: 'WhatsApp Marketing',
    description: 'Set up campaigns for sales and announcements to engage your audience directly.',
  },
  {
    icon: <ChatBubbleBottomCenterTextIcon />,
    title: 'AI Chatbots',
    description: 'Integrate intelligent chatbots to handle customer queries 24/7, improving support and satisfaction.',
  },
  {
    icon: <EnvelopeIcon />,
    title: 'Bulk Email Management',
    description: 'Manage and execute your bulk email campaigns effectively to reach a wider audience.',
  },
];

const eventServices = [
  {
    icon: <EnvelopeOpenIcon />,
    title: 'Bulk Digital Invitations',
    description: 'Send beautiful digital invitations and track RSVPs with ease for seamless event planning.',
  },
  {
    icon: <BellAlertIcon />,
    title: 'Automated Event Reminders',
    description: 'Keep your guests informed and engaged by automating event reminders for all attendees.',
  },
  {
    icon: <QuestionMarkCircleIcon />,
    title: 'Guest Query Bot',
    description: 'Deploy a smart bot to instantly answer guest questions about logistics, schedules, and more.',
  },
];

const ServiceCard: React.FC<{ title: string; subtitle: string; icon: React.ReactNode; services: { icon: React.ReactNode; title: string; description: string }[] }> = ({ title, subtitle, icon, services }) => (
  <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 transform transition-all duration-500 hover:scale-[1.02] hover:border-brand-blue/50 shadow-2xl shadow-slate-900/50">
    <div className="flex items-center mb-6">
      <div className="bg-slate-700 p-3 rounded-lg mr-4 text-brand-blue">{icon}</div>
      <div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-brand-blue font-semibold">{subtitle}</p>
      </div>
    </div>
    <ul className="space-y-6">
      {services.map((service, index) => (
        <li key={index} className="flex items-start">
          <div className="text-brand-light mr-4 mt-1 flex-shrink-0">{service.icon}</div>
          <div>
            <h4 className="font-semibold text-slate-100">{service.title}</h4>
            <p className="text-slate-400">{service.description}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 animate-fade-in-up" style={{ animationDelay: '400ms', opacity: 0 }}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <ServiceCard 
            title="For Your Business"
            subtitle="Growth & Efficiency"
            icon={<ChartBarIcon />}
            services={businessServices}
          />
          <ServiceCard 
            title="For Your Special Events"
            subtitle="Weddings & Functions"
            icon={<CakeIcon />}
            services={eventServices}
          />
        </div>
      </div>
    </section>
  );
};
