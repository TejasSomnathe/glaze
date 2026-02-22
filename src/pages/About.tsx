import { Link } from "react-router-dom";
import { ArrowRight, Shield, Globe, Award, Target, Eye, Heart, CheckCircle } from "lucide-react";

const milestones = [
  { year: "2008", title: "Founded", description: "Started with a vision to transform healthcare" },
  { year: "2012", title: "First Product Launch", description: "Introduced our first pharmaceutical product" },
  { year: "2015", title: "Global Expansion", description: "Expanded operations to 20+ countries" },
  { year: "2018", title: "R&D Center", description: "Opened state-of-the-art research facility" },
  { year: "2021", title: "ISO Certification", description: "Achieved ISO 9001 and GMP certification" },
  { year: "2024", title: "Market Leader", description: "Recognized as industry leader globally" },
];

const values = [
  {
    icon: Heart,
    title: "Patient-Centric",
    description: "Every decision we make is guided by the impact on patients' lives.",
  },
  {
    icon: Shield,
    title: "Quality First",
    description: "We never compromise on quality or safety in our products.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "Making healthcare accessible to communities worldwide.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Continuously pushing boundaries in life science research.",
  },
];

const team = [
  {
    name: "Dr. James Wilson",
    role: "Chief Executive Officer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop",
    bio: "20+ years in pharmaceutical leadership",
  },
  {
    name: "Dr. Sarah Martinez",
    role: "Chief Scientific Officer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop",
    bio: "PhD in Molecular Biology, 15+ years research experience",
  },
  {
    name: "Dr. Michael Chen",
    role: "VP of Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    bio: "Expert in manufacturing and supply chain",
  },
  {
    name: "Dr. Emily Johnson",
    role: "Head of Regulatory Affairs",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop",
    bio: "Former FDA consultant, 18+ years experience",
  },
];

function Lightbulb({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
      <path d="M9 18h6"/>
      <path d="M10 22h4"/>
    </svg>
  );
}

export default function About() {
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
              About Glaze Life Science
            </span>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Pioneering the Future of
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600"> Healthcare</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Since 2008, we have been committed to developing innovative pharmaceutical solutions 
              that improve and save lives around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-8 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a global leader in life sciences, pioneering innovative solutions that 
                transform healthcare and improve quality of life for people everywhere.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To develop and deliver high-quality, affordable pharmaceutical products through 
                cutting-edge research, ethical practices, and strategic partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                A Journey of Innovation and Excellence
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2008, Glaze Life Science began with a simple vision: to make 
                high-quality healthcare accessible to everyone. What started as a small 
                research facility has grown into a global pharmaceutical company.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Today, we operate in over 50 countries, with a portfolio of 500+ products 
                spanning pharmaceutical, biotechnology, and medical device categories. Our 
                commitment to innovation, quality, and patient welfare remains unchanged.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-teal-600">500+</p>
                  <p className="text-sm text-gray-600">Products</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-teal-600">50+</p>
                  <p className="text-sm text-gray-600">Countries</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-teal-600">1000+</p>
                  <p className="text-sm text-gray-600">Employees</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=600&h=500&fit=crop"
                alt="Modern laboratory"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center space-x-3">
                  <Award className="w-10 h-10 text-teal-600" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">15+ Years</p>
                    <p className="text-sm text-gray-500">of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Our Journey
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              Milestones That Define Us
            </h2>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-teal-500 to-emerald-500"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}>
                    <div className="bg-gray-50 p-6 rounded-xl inline-block">
                      <p className="text-2xl font-bold text-teal-600 mb-1">{milestone.year}</p>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">{milestone.title}</h4>
                      <p className="text-gray-600 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full flex items-center justify-center z-10">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              What Drives Us Forward
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Leadership
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              Meet Our Executive Team
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              Guided by industry veterans with decades of experience in pharmaceutical development and healthcare.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-teal-600 font-medium text-sm mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join Us in Transforming Healthcare
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Whether you're looking for partnership opportunities or career prospects, 
            we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 font-semibold rounded-xl hover:shadow-xl transition-all duration-300"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300"
            >
              View Our Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
