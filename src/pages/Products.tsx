import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Filter, CheckCircle, Star } from "lucide-react";

const categories = [
  "All Products",
  "Cardiovascular",
  "Oncology",
  "Neurology",
  "Anti-infectives",
  "Diabetes",
  "Pain Management",
  "Respiratory",
];

const products = [
  {
    id: 1,
    name: "CardioMax Tablets",
    category: "Cardiovascular",
    description: "Advanced cardiovascular medication for hypertension management with extended-release formula.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
    features: ["Once-daily dosing", "Minimal side effects", "Proven efficacy"],
    approval: "FDA Approved",
  },
  {
    id: 2,
    name: "OncoShield Capsules",
    category: "Oncology",
    description: "Targeted therapy for certain types of cancer with improved patient outcomes.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop",
    features: ["Targeted delivery", "Reduced toxicity", "Immunotherapy enhanced"],
    approval: "FDA Approved",
  },
  {
    id: 3,
    name: "NeuroCalm Tablets",
    category: "Neurology",
    description: "Comprehensive treatment for neurological disorders including epilepsy and anxiety.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop",
    features: ["Fast acting", "Long-lasting effect", "Well tolerated"],
    approval: "FDA Approved",
  },
  {
    id: 4,
    name: "InfectGuard Syrup",
    category: "Anti-infectives",
    description: "Broad-spectrum antibiotic for treatment of various bacterial infections.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
    features: ["Wide spectrum", "Cherry flavor", "Pediatric friendly"],
    approval: "FDA Approved",
  },
  {
    id: 5,
    name: "DiaWell Injectable",
    category: "Diabetes",
    description: "Advanced insulin formulation for effective blood sugar management.",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop",
    features: ["Rapid onset", "Precise dosing", "Storage stable"],
    approval: "FDA Approved",
  },
  {
    id: 6,
    name: "PainEase Rapid",
    category: "Pain Management",
    description: "Fast-acting analgesic for acute and chronic pain management.",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=300&fit=crop",
    features: ["Quick relief", "Non-addictive", "Extended action"],
    approval: "FDA Approved",
  },
  {
    id: 7,
    name: "RespiCare Inhaler",
    category: "Respiratory",
    description: "Advanced inhaler for asthma and COPD treatment with enhanced delivery.",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=300&fit=crop",
    features: ["Fine particle", "Dose counter", "Easy to use"],
    approval: "FDA Approved",
  },
  {
    id: 8,
    name: "CardioFlow Injection",
    category: "Cardiovascular",
    description: "Emergency cardiovascular medication for acute cardiac conditions.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
    features: ["Emergency use", "Rapid action", "Hospital grade"],
    approval: "FDA Approved",
  },
  {
    id: 9,
    name: "NeuroBalance Tablets",
    category: "Neurology",
    description: "Treatment for Parkinson's disease with improved motor function control.",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop",
    features: ["Motor control", "Daily convenience", "Well studied"],
    approval: "FDA Approved",
  },
];

const certifications = [
  { name: "FDA Approved", icon: CheckCircle },
  { name: "WHO-GMP Certified", icon: CheckCircle },
  { name: "ISO 9001", icon: CheckCircle },
  { name: "EU GMP Compliant", icon: CheckCircle },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All Products" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-50 via-white to-teal-50 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-teal-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-6">
              Our Products
            </span>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Comprehensive
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600"> Pharmaceutical Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover our wide range of high-quality pharmaceutical products designed 
              to meet diverse healthcare needs across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Bar */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center space-x-2">
                <cert.icon className="w-5 h-5 text-teal-600" />
                <span className="text-gray-700 font-medium">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? "bg-teal-600 text-white shadow-lg shadow-teal-500/25"
                      : "bg-white text-gray-600 hover:bg-teal-50 hover:text-teal-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search and Filter Toggle */}
            <div className="flex items-center space-x-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-teal-600 text-white text-xs font-medium rounded-full">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-teal-500 mr-2" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="flex items-center text-sm text-teal-600 font-medium">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      {product.approval}
                    </span>
                    <Link
                      to="/contact"
                      className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700"
                    >
                      Inquire
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Product Categories Detail */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Therapeutic Areas We Serve
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              Our comprehensive product portfolio covers major therapeutic areas 
              addressing global health challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Cardiovascular",
                description: "Innovative treatments for heart conditions, hypertension, and blood pressure management.",
                products: "45+ Products",
              },
              {
                title: "Oncology",
                description: "Advanced cancer therapies including targeted treatments and immunotherapy.",
                products: "30+ Products",
              },
              {
                title: "Neurology",
                description: "Comprehensive solutions for neurological and psychiatric disorders.",
                products: "35+ Products",
              },
              {
                title: "Anti-infectives",
                description: "Broad-spectrum antibiotics and antiviral medications.",
                products: "50+ Products",
              },
              {
                title: "Diabetes",
                description: "Complete diabetes management from insulin to oral hypoglycemics.",
                products: "25+ Products",
              },
              {
                title: "Pain Management",
                description: "Safe and effective pain relief solutions for acute and chronic conditions.",
                products: "40+ Products",
              },
            ].map((area, index) => (
              <div
                key={index}
                className="p-8 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-teal-50 hover:to-emerald-50 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <span className="text-teal-600 font-medium">{area.products}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Need Custom Pharmaceutical Solutions?
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Contact our team to discuss custom formulations, private labeling, 
            or bulk orders for your organization.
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
              to="/services"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
