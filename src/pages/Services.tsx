import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, Shield, ClipboardList, Truck, Microscope, FileText, Users, Factory, TestTube } from "lucide-react";

const services = [
  {
    icon: FlaskConical,
    title: "Pharmaceutical Development",
    description: "End-to-end drug development services from concept to commercialization, including formulation development and analytical services.",
    features: [
      "Formulation development",
      "Analytical method development",
      "Stability studies",
      "Scale-up manufacturing",
    ],
  },
  {
    icon: Microscope,
    title: "Clinical Research",
    description: "Comprehensive clinical trial management and execution across all phases of clinical development.",
    features: [
      "Phase I-IV clinical trials",
      "Site selection and management",
      "Data management",
      "Medical monitoring",
    ],
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Ensuring compliance with global regulatory standards through rigorous quality control and assurance processes.",
    features: [
      "GMP compliance auditing",
      "Quality control testing",
      "Document management",
      "Regulatory compliance",
    ],
  },
  {
    icon: FileText,
    title: "Regulatory Affairs",
    description: "Strategic regulatory guidance and submission support for global market access.",
    features: [
      "Regulatory strategy",
      "Product registration",
      "IND/NDA submissions",
      "Regulatory consulting",
    ],
  },
  {
    icon: Factory,
    title: "Contract Manufacturing",
    description: "State-of-the-art manufacturing facilities for pharmaceutical production at scale.",
    features: [
      "Solid dosage forms",
      "Liquid preparations",
      "Injectable manufacturing",
      "Packaging services",
    ],
  },
  {
    icon: Truck,
    title: "Supply Chain Management",
    description: "End-to-end logistics and supply chain solutions ensuring product integrity worldwide.",
    features: [
      "Cold chain logistics",
      "Global distribution",
      "Inventory management",
      "Track and trace",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery & Development",
    description: "Research and identify potential drug candidates through screening and optimization.",
  },
  {
    number: "02",
    title: "Preclinical Testing",
    description: "Conduct laboratory and animal studies to evaluate safety and efficacy.",
  },
  {
    number: "03",
    title: "Clinical Trials",
    description: "Execute human trials across Phase I, II, and III to confirm therapeutic benefits.",
  },
  {
    number: "04",
    title: "Regulatory Approval",
    description: "Submit comprehensive data to regulatory authorities for marketing approval.",
  },
  {
    number: "05",
    title: "Commercialization",
    description: "Launch and distribute products to global markets with ongoing monitoring.",
  },
];

const capabilities = [
  {
    icon: FlaskConical,
    title: "R&D Facilities",
    description: "State-of-the-art research laboratories equipped with cutting-edge technology.",
    value: "50+ Scientists",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "GMP-certified facilities with annual production capacity of 2 billion units.",
    value: "5 Manufacturing Sites",
  },
  {
    icon: TestTube,
    title: "Quality Control",
    description: "Advanced analytical laboratories for comprehensive product testing.",
    value: "ISO 17025 Accredited",
  },
  {
    icon: Users,
    title: "Clinical Operations",
    description: "Global clinical trial network with access to diverse patient populations.",
    value: "200+ Trial Sites",
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-white to-teal-50 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-teal-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600"> Life Science Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              From drug discovery to commercial manufacturing, we provide end-to-end 
              solutions that accelerate your path to market.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              Our comprehensive suite of services covers the entire pharmaceutical 
              product lifecycle.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Our Process
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              From Concept to Market
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              A proven, systematic approach to pharmaceutical development that 
              ensures quality and regulatory compliance at every step.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-emerald-500 transform -translate-y-1/2 hidden lg:block"></div>
            <div className="grid md:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                      <span className="text-white font-bold">{step.number}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
                Our Capabilities
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Infrastructure for Innovation
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our world-class facilities and expert teams are equipped to handle 
                projects of any scale, from early-stage research to commercial production.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {capabilities.map((cap, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <cap.icon className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{cap.title}</h4>
                      <p className="text-sm text-teal-600">{cap.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=600&h=500&fit=crop"
                alt="Advanced laboratory"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center space-x-3">
                  <ClipboardList className="w-10 h-10 text-teal-600" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">500+</p>
                    <p className="text-sm text-gray-500">Projects Completed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Why Partner With Us
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Regulatory Expertise",
                description: "Deep knowledge of FDA, EMA, and other global regulatory frameworks ensures smooth approvals.",
                stats: "98% Approval Rate",
              },
              {
                title: "Quality Commitment",
                description: "Unwavering dedication to quality at every step, from raw materials to finished products.",
                stats: "ISO 9001 Certified",
              },
              {
                title: "Scalable Solutions",
                description: "Flexible manufacturing and development capabilities that grow with your needs.",
                stats: "2B+ Annual Capacity",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <span className="text-teal-600 font-bold">{item.stats}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Let's discuss how our services can help bring your pharmaceutical 
            innovation to market faster and more efficiently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 font-semibold rounded-xl hover:shadow-xl transition-all duration-300"
            >
              Get a Quote
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
