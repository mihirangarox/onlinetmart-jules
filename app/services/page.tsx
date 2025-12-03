import type { Metadata } from 'next';
import { Shirt, Printer, User, Layers } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services | Online Tmart',
  description: 'Explore our services including custom t-shirt printing, embroidery, corporate uniforms, and promotional wear in Sri Lanka.',
};

export default function Services() {
  const services = [
    {
      title: 'T-Shirt Printing',
      description: 'High-quality screen and digital printing for t-shirts. Perfect for events, teams, and promotions.',
      icon: Printer,
      details: ['Screen Printing', 'Digital (DTG)', 'Heat Transfer', 'Sublimation']
    },
    {
      title: 'Embroidery Services',
      description: 'Premium embroidery for a professional and durable finish. Ideal for polo shirts, caps, and uniforms.',
      icon: Layers,
      details: ['Corporate Logos', 'Monograms', '3D Puff Embroidery', 'Patches']
    },
    {
      title: 'Corporate Uniforms',
      description: 'Custom uniforms that reflect your brand identity. We supply office wear, workwear, and event staff attire.',
      icon: User,
      details: ['Office Shirts', 'Polo T-shirts', 'Jackets & Vests', 'Aprons']
    },
    {
      title: 'Custom Apparel',
      description: 'Beyond t-shirts, we customize hoodies, caps, bags, and sports jerseys to your exact specifications.',
      icon: Shirt,
      details: ['Hoodies', 'Caps & Hats', 'Sports Jerseys', 'Tote Bags']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
       <div className="bg-slate-900 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Our Services</h1>
        <p className="mt-4 text-gray-300">Comprehensive printing and embroidery solutions</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-6 p-6 border rounded-xl hover:shadow-lg transition-shadow bg-gray-50">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <service.icon size={32} />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h2>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {service.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Need something specific?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We handle custom requests of all sizes. If you don't see what you're looking for, get in touch with us.
          </p>
          <Link 
            href="/contact" 
            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors inline-block"
          >
            Contact Us for a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
