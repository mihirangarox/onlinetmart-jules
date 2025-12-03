import Link from "next/link";
import { ArrowRight, CheckCircle, PenTool, Printer, Shirt } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:w-2/3">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Sri Lanka’s #1 <span className="text-blue-400">Custom T-Shirt</span> Printing & Embroidery Service
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
              We bring your designs to life with high-quality printing and precision embroidery. 
              Perfect for corporate uniforms, events, and personal style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/custom-order" 
                className="bg-accent hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                Start Your Order <ArrowRight size={20} />
              </Link>
              <Link 
                href="/gallery" 
                className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-bold py-3 px-8 rounded-full transition-colors text-center"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Brief */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Online Tmart?</h2>
            <p className="mt-4 text-gray-600">Established in 2014, we are trusted by thousands across Sri Lanka.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-slate-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Printer size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Advanced Printing</h3>
              <p className="text-gray-600">State-of-the-art screen printing and digital printing technology for vibrant, long-lasting colors.</p>
            </div>
            
            <div className="p-6 bg-slate-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <PenTool size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Precision Embroidery</h3>
              <p className="text-gray-600">High-quality embroidery for a professional look on uniforms, caps, and polos.</p>
            </div>
            
            <div className="p-6 bg-slate-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">We inspect every item to ensure it meets our strict quality standards before delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex justify-between items-end mb-12">
             <div>
                <h2 className="text-3xl font-bold text-gray-900">Our Core Services</h2>
                <p className="mt-2 text-gray-600">From single custom pieces to bulk corporate orders.</p>
             </div>
             <Link href="/services" className="text-blue-600 font-semibold hover:underline hidden md:block">
               View All Services &rarr;
             </Link>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Custom T-Shirts', icon: Shirt },
                { title: 'Corporate Uniforms', icon: Printer },
                { title: 'Sportswear', icon: Shirt },
                { title: 'Caps & Hats', icon: Shirt },
              ].map((service, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:border-blue-500 transition-colors group cursor-pointer">
                  <service.icon className="text-gray-400 group-hover:text-blue-500 mb-4 transition-colors" size={32} />
                  <h3 className="text-lg font-bold group-hover:text-blue-600 transition-colors">{service.title}</h3>
                </div>
              ))}
           </div>
           
           <div className="mt-8 text-center md:hidden">
              <Link href="/services" className="text-blue-600 font-semibold hover:underline">
               View All Services &rarr;
             </Link>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Create Your Custom Apparel?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Get a quote today and let us handle the rest. Fast turnaround and island-wide delivery.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/contact" className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-colors">
              Contact Us
            </Link>
            <Link href="/custom-order" className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-500 transition-colors border border-blue-500">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
