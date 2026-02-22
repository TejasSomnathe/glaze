import { Link } from "react-router-dom";
import { ArrowRight, Microscope, Dna, Brain, Heart, Pill, Beaker, ChevronRight, BookOpen, Users } from "lucide-react";

const researchAreas = [
  {
    icon: Dna,
    title: "Gene Therapy",
    description: "Pioneering genetic treatments for inherited disorders and advanced diseases.",
    focus: ["CRISPR Technologies", "Viral Vectors", "Gene Editing"],
  },
  {
    icon: Beaker,
    title: "Cell Therapy",
    description: "Developing cell-based treatments for regenerative medicine and immunotherapies.",
    focus: ["Stem Cell Research", "CAR-T Cell Therapy", "Tissue Engineering"],
  },
  {
    icon: Brain,
    title: "Neuroscience",
    description: "Advancing treatments for neurological and psychiatric disorders.",
    focus: ["Alzheimer's & Parkinson's", "Depression & Anxiety", "Chronic Pain"],
  },
  {
    icon: Heart,
    title: "Cardiovascular Research",
    description: "Innovative therapies for heart disease and circulatory disorders.",
    focus: ["Heart Failure", "Hypertension", "Arrhythmia"],
  },
  {
    icon: Pill,
    title: "Oncology",
    description: "Next-generation cancer treatments with improved efficacy and reduced toxicity.",
    focus: ["Targeted Therapy", "Immunotherapy", "Combination Therapies"],
  },
  {
    icon: Beaker,
    title: "Immunology",
    description: "Cutting-edge research in immune system modulation and autoimmune diseases.",
    focus: ["Autoimmune Disorders", "Vaccines", "Immuno-oncology"],
  },
];

const publications = [
  {
    title: "Novel CRISPR-Based Gene Therapy for Sickle Cell Disease",
    journal: "Nature Medicine",
    year: "2024",
    authors: "Dr. Sarah Martinez, et al.",
  },
  {
    title: "Advances in CAR-T Cell Therapy for Solid Tumors",
    journal: "Cancer Cell",
    year: "2024",
    authors: "Dr. James Wilson, et al.",
  },
  {
    title: "Targeted Drug Delivery Using Nanoparticles",
    journal: "Journal of Pharmaceutical Sciences",
    year: "2023",
    authors: "Dr. Michael Chen, et al.",
  },
  {
    title: "Novel Biomarkers for Early Detection of Alzheimer's",
    journal: "Alzheimer's & Dementia",
    year: "2023",
    authors: "Dr. Emily Johnson, et al.",
  },
];

const collaborations = [
  { name: "National Institutes of Health", type: "Government Research" },
  { name: "Johns Hopkins University", type: "Academic Partnership" },
  { name: "Stanford Medicine", type: "Clinical Research" },
  { name: "Mayo Clinic", type: "Clinical Trials" },
  { name: "Harvard Medical School", type: "Research Collaboration" },
  { name: "Cleveland Clinic", type: "Clinical Partnership" },
];

const labs = [
  {
    name: "Molecular Biology Lab",
    description: "Advanced facilities for genetic analysis and gene editing research.",
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=400&h=300&fit=crop",
  },
  {
    name: "Cell Culture Facility",
    description: "State-of-the-art cell culture and stem cell research capabilities.",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop",
  },
  {
    name: "Pharmacology Lab",
    description: "Comprehensive drug testing and pharmacological studies.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop",
  },
];

export default function Research() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-50 via-white to-teal-50 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-teal-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-200 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-6">
              Research & Development
            </span>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Innovation Through
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600"> Research</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our cutting-edge research programs drive the development of breakthrough 
              therapies that address unmet medical needs worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Research Focus
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              Therapeutic Areas of Innovation
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              Our research programs span multiple therapeutic areas, each led by 
              world-renowned scientists and supported by cutting-edge technology.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchAreas.map((area, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <area.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{area.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{area.description}</p>
                <div className="flex flex-wrap gap-2">
                  {area.focus.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Facilities */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
                Our Facilities
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                World-Class Research Infrastructure
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our state-of-the-art research facilities span over 50,000 square feet 
                and are equipped with the latest technology for advanced drug discovery 
                and development.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Advanced genomics and proteomics platforms",
                  "High-throughput screening facilities",
                  "BSL-3 laboratory for infectious disease research",
                  "Advanced imaging and microscopy centers",
                  "Animal research facility with GLP certification",
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <Microscope className="w-5 h-5 text-teal-600 mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700"
              >
                Schedule a Facility Tour
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="grid gap-6">
              {labs.map((lab, index) => (
                <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="relative h-40">
                    <img
                      src={lab.image}
                      alt={lab.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="font-semibold">{lab.name}</h3>
                      <p className="text-sm text-white/80">{lab.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
                Publications
              </span>
              <h2 className="text-4xl font-bold text-gray-900">
                Recent Research Publications
              </h2>
            </div>
            <Link
              to="/contact"
              className="mt-4 md:mt-0 inline-flex items-center text-teal-600 font-semibold hover:text-teal-700"
            >
              View All Publications
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {publications.map((pub, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl hover:bg-teal-50 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <BookOpen className="w-4 h-4 text-teal-600 mr-2" />
                      <span className="text-sm text-teal-600 font-medium">{pub.journal}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-sm text-gray-500">{pub.year}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-gray-600">{pub.authors}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-teal-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaborations */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              Partnerships
            </span>
            <h2 className="text-4xl font-bold text-gray-900">
              Research Collaborations
            </h2>
            <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto">
              We partner with leading academic institutions, research organizations, 
              and healthcare providers to advance medical science.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collaborations.map((collab, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{collab.name}</h3>
                    <p className="text-sm text-gray-500">{collab.type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: "100+", label: "Active Researchers" },
              { value: "50+", label: "Clinical Trials" },
              { value: "200+", label: "Publications" },
              { value: "25+", label: "Patent Applications" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-teal-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Partner With Our Research Team
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Whether you're looking for research collaboration, licensing opportunities, 
            or academic partnerships, we'd love to explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-700 transition-all duration-300"
            >
              Start a Conversation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
