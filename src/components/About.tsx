import { CheckCircle } from 'lucide-react';

export function About() {
  const benefits = [
    'Modern, responsive design',
    'Lightning-fast performance',
    'SEO optimized',
    'Secure and scalable',
    'AI-powered automation',
    '24/7 support',
  ];

  return (
    <section id="about" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              We combine cutting-edge technology with creative design to deliver
              exceptional digital experiences that drive results.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-12 text-white">
            <div className="space-y-8">
              <div>
                <div className="text-5xl font-bold mb-2">100+</div>
                <div className="text-blue-200">Projects Completed</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">50+</div>
                <div className="text-blue-200">Happy Clients</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">5+</div>
                <div className="text-blue-200">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
