import React from 'react';
import { Target, Shield, Users, TrendingUp } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Leads Qualifiés",
      description: "Acquisition de prospects hautement qualifiés pour l'assurance auto et habitation"
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Solutions Sécurisées",
      description: "Protection maximale des données et conformité aux normes de sécurité"
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Accompagnement Personnalisé",
      description: "Support dédié et solutions adaptées à vos besoins spécifiques"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
      title: "Optimisation Continue",
      description: "Amélioration constante des performances et du ROI"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des solutions innovantes pour développer votre portefeuille clients
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow">
              <div className="mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}