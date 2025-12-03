import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Online Tmart',
  description: 'Learn about Online Tmart, Sri Lanka’s leading custom t-shirt printing and embroidery service established in 2014.',
};

export default function About() {
  return (
    <div className="bg-white">
      <div className="bg-slate-900 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">About Us</h1>
        <p className="mt-4 text-gray-300">Building trust through quality since 2014</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose lg:prose-xl mx-auto text-gray-700">
          <p className="lead text-xl md:text-2xl font-medium mb-8">
            Online Tmart is Sri Lanka’s leading provider of custom t-shirt printing and embroidery services. 
            We specialize in producing high-quality custom apparel including t-shirts, hoodies, caps, uniforms, and promotional wear.
          </p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Our Story</h2>
          <p className="mb-6">
            Established in 2014, Online Tmart started with a simple mission: to provide high-quality, customizable apparel to the Sri Lankan market 
            with a focus on customer service and speed. Over the years, we have grown from a small workshop to a full-scale production facility, 
            serving both individual customers and large corporate clients.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">What We Do</h2>
          <p className="mb-6">
            We combine precision craftsmanship, a skilled team, and advanced printing technology to deliver products that exceed expectations. 
            Whether you need a single custom gift or 1,000 uniforms for your company, we treat every order with the same level of care and attention to detail.
          </p>
          
          <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">Our Expertise Includes:</h3>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>Screen Printing</li>
            <li>Digital Printing (DTG)</li>
            <li>Heat Transfer</li>
            <li>Computerized Embroidery</li>
            <li>Sublimation Printing</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-blue-800">Quality</h4>
              <p className="text-sm">We never compromise on the quality of our materials or prints.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-blue-800">Creativity</h4>
              <p className="text-sm">We help bring your unique ideas and designs to life.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2 text-blue-800">Reliability</h4>
              <p className="text-sm">We deliver on time, every time.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
