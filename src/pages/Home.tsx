import { Link } from "react-router-dom";
import { ArrowRight, Shield, FlaskConical, Users, Award, Globe, CheckCircle, Star } from "lucide-react";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Products Launched" },
  { value: "50+", label: "Countries Served" },
  { value: "1000+", label: "Clients Worldwide" },
];

const features = [
  {
    icon: FlaskConical,
    title: "Advanced Research",
    description: "State-of-the-art laboratories with cutting-edge technology for innovative drug discovery.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous quality control processes ensuring the highest standards of safety and efficacy.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Dedicated scientists and professionals with decades of combined experience in life sciences.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Operating in over 50 countries with a robust distribution network worldwide.",
  },
];

const products = [
  {
    name: "Pharmaceutical Formulations",
    description: "Innovative drug delivery systems and generic pharmaceuticals",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop",
  },
  {
    name: "Biotechnology Solutions",
    description: "Cutting-edge biotech products for modern healthcare",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop",
  },
  {
    name: "Medical Devices",
    description: "Advanced medical devices for diagnosis and treatment",
    image: "https://images.unsplash.com/photo-1516549655169-df83a092dd14?w=400&h=300&fit=crop",
  },
];

const testimonials = [
  {
    name: "Dr. Sarah Johnson",
    role: "Chief Medical Officer",
    company: "Global Health Partners",
    content: "Glaze Life Science has been instrumental in bringing innovative treatments to market. Their commitment to quality is unmatched.",
    rating: 5,
  },
  {
    name: "Dr. Michael Chen",
    role: "Research Director",
    company: "BioTech Innovations Inc.",
    content: "The expertise and dedication of the Glaze team has significantly accelerated our drug development pipeline.",
    rating: 5,
  },
  {
    name: "Dr. Emily Roberts",
    role: "Head of Pharmacy",
    company: "MedCare Systems",
    content: "Outstanding partnership and exceptional product quality. They truly understand the needs of modern healthcare.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-200 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-teal-100 rounded-full">
                <span className="w-2 h-2 bg-teal-600 rounded-full mr-2"></span>
                <span className="text-teal-700 text-sm font-medium">Pioneering Life Science Innovation</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Advancing
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600"> Healthcare </span>
                Through Innovation
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                We are dedicated to developing groundbreaking pharmaceutical solutions that improve 
                lives and shape the future of healthcare worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-teal-500/25 transition-all duration-300"
                >
                  Explore Products
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-teal-500 hover:text-teal-600 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
              
              {/* Trust Badges */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2">
                  <Award className="w-6 h-6 text-teal-600" />
                  <span className="text-gray-600 text-sm">ISO 9001 Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-6 h-6 text-teal-600" />
                  <span className="text-gray-600 text-sm">GMP Compliant</span>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=600&h=500&fit=crop"
                  alt="Scientists working in laboratory"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 z-20">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <FlaskConical className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">98%</p>
                    <p className="text-sm text-gray-500">Client Satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-teal-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Excellence in Every Aspect
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine cutting-edge technology with decades of expertise to deliver 
              unparalleled results in pharmaceutical development and healthcare solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <span className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
                Our Products
              </span>
              <h2 className="text-4xl font-bold text-gray-900">
                Comprehensive Healthcare Solutions
              </h2>
            </div>
            <Link
              to="/products"
              className="mt-4 md:mt-0 inline-flex items-center text-teal-600 font-semibold hover:text-teal-700"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <Link
                    to="/products"
                    className="inline-flex items-center text-teal-600 font-medium hover:text-teal-700"
                  >
                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="p-8 bg-gray-50 rounded-2xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Healthcare?
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Partner with us to bring innovative pharmaceutical solutions to market. 
            Let's work together to improve lives worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 font-semibold rounded-xl hover:shadow-xl transition-all duration-300"
            >
              Get In Touch
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Checklist */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
                Our Commitment
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Quality is Our Foundation
              </h2>
              <div className="space-y-4">
                {[
                  "FDA and WHO-GMP certified manufacturing facilities",
                  "Stringent quality control at every stage",
                  "Advanced analytics and testing capabilities",
                  "Continuous improvement and innovation",
                  "Environmental sustainability practices",
                  "Comprehensive regulatory compliance",
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-teal-500 mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop"
                alt="Quality control laboratory"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center space-x-3">
                  <Shield className="w-10 h-10 text-teal-600" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">100%</p>
                    <p className="text-sm text-gray-500">Quality Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
