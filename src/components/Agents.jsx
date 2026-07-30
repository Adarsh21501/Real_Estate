import React, { useState } from 'react';
import { 
  Search, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  Users, 
  TrendingUp, 
  Shield,
  Filter,
  ChevronDown,
  Linkedin,
  MessageCircle,
  Calendar,
  Home,
  Building,
  DollarSign,
  Clock,
  CheckCircle
} from 'lucide-react';

function Agents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const agents = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      title: 'Senior Real Estate Advisor',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      email: 'rajesh@crownenterprizes.com',
      phone: '+91-9876543210',
      experience: '15+ Years',
      specialty: 'Luxury Properties',
      location: 'Bangalore',
      rating: 4.9,
      reviews: 127,
      propertiesSold: 250,
      bio: 'Expert in luxury residential and commercial properties with extensive market knowledge and client satisfaction.',
      languages: ['English', 'Hindi', 'Kannada'],
      certifications: ['Licensed Real Estate Agent', 'Property Investment Specialist'],
      achievements: ['Top Performer 2023', 'Customer Choice Award'],
      totalSales: '₹50+ Crores'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      title: 'Property Investment Consultant',
      photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      email: 'priya@crownenterprizes.com',
      phone: '+91-9876543211',
      experience: '12+ Years',
      specialty: 'Investment Properties',
      location: 'Mumbai',
      rating: 4.8,
      reviews: 98,
      propertiesSold: 180,
      bio: 'Specialized in investment advisory and portfolio management with proven track record in maximizing ROI.',
      languages: ['English', 'Hindi', 'Marathi'],
      certifications: ['Investment Advisory License', 'Real Estate Valuation Expert'],
      achievements: ['Best Investment Advisor 2023', 'Excellence Award'],
      totalSales: '₹35+ Crores'
    },
    {
      id: 3,
      name: 'Amit Patel',
      title: 'Commercial Property Specialist',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      email: 'amit@crownenterprizes.com',
      phone: '+91-9876543212',
      experience: '10+ Years',
      specialty: 'Commercial Properties',
      location: 'Pune',
      rating: 4.7,
      reviews: 85,
      propertiesSold: 120,
      bio: 'Commercial real estate expert with deep understanding of business property requirements and market trends.',
      languages: ['English', 'Hindi', 'Gujarati'],
      certifications: ['Commercial Real Estate License', 'Business Property Specialist'],
      achievements: ['Commercial Excellence Award', 'Top Sales 2023'],
      totalSales: '₹40+ Crores'
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      title: 'Residential Property Expert',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      email: 'sneha@crownenterprizes.com',
      phone: '+91-9876543213',
      experience: '8+ Years',
      specialty: 'Residential Properties',
      location: 'Hyderabad',
      rating: 4.9,
      reviews: 156,
      propertiesSold: 200,
      bio: 'Passionate about helping families find their dream homes with personalized service and attention to detail.',
      languages: ['English', 'Telugu', 'Hindi'],
      certifications: ['Residential Property License', 'Home Buying Specialist'],
      achievements: ['Customer Satisfaction Award', 'Rising Star 2023'],
      totalSales: '₹30+ Crores'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      title: 'Luxury Villa Consultant',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      email: 'vikram@crownenterprizes.com',
      phone: '+91-9876543214',
      experience: '11+ Years',
      specialty: 'Luxury Villas',
      location: 'Chennai',
      rating: 4.8,
      reviews: 92,
      propertiesSold: 95,
      bio: 'Specializes in high-end luxury villas and premium properties with exceptional market knowledge.',
      languages: ['English', 'Tamil', 'Hindi'],
      certifications: ['Luxury Property Specialist', 'Premium Real Estate License'],
      achievements: ['Luxury Sales Excellence', 'Premium Property Expert'],
      totalSales: '₹45+ Crores'
    },
    {
      id: 6,
      name: 'Kavya Nair',
      title: 'First-Time Buyer Specialist',
      photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      email: 'kavya@crownenterprizes.com',
      phone: '+91-9876543215',
      experience: '6+ Years',
      specialty: 'First-Time Buyers',
      location: 'Kochi',
      rating: 4.9,
      reviews: 134,
      propertiesSold: 165,
      bio: 'Dedicated to guiding first-time buyers through their property journey with patience and expertise.',
      languages: ['English', 'Malayalam', 'Hindi'],
      certifications: ['First-Time Buyer Specialist', 'Home Loan Advisory'],
      achievements: ['New Buyer Excellence', 'Trust Builder Award'],
      totalSales: '₹25+ Crores'
    }
  ];

  const specialties = ['all', 'Luxury Properties', 'Investment Properties', 'Commercial Properties', 'Residential Properties', 'Luxury Villas', 'First-Time Buyers'];
  const locations = ['all', 'Bangalore', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Kochi'];

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSpecialty = selectedSpecialty === 'all' || agent.specialty === selectedSpecialty;
    const matchesLocation = selectedLocation === 'all' || agent.location === selectedLocation;
    
    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  const stats = [
    { icon: <Users className="w-8 h-8" />, number: '25+', label: 'Expert Agents', color: 'bg-blue-100 text-blue-600' },
    { icon: <Award className="w-8 h-8" />, number: '1500+', label: 'Properties Sold', color: 'bg-green-100 text-green-600' },
    { icon: <Star className="w-8 h-8" />, number: '4.8', label: 'Average Rating', color: 'bg-yellow-100 text-yellow-600' },
    { icon: <TrendingUp className="w-8 h-8" />, number: '95%', label: 'Client Satisfaction', color: 'bg-purple-100 text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-none {
          display: block;
          -webkit-line-clamp: unset;
          -webkit-box-orient: unset;
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 py-20">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Professional team"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Meet Our 
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Expert Agents</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 mb-8">
              Professional real estate experts dedicated to helping you find your perfect property
            </p>
            
            {/* Search and Filter Bar */}
            <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 shadow-2xl">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search agents by name, specialty, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  />
                </div>
                
                <div className="flex gap-4">
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  >
                    {specialties.map(specialty => (
                      <option key={specialty} value={specialty}>
                        {specialty === 'all' ? 'All Specialties' : specialty}
                      </option>
                    ))}
                  </select>
                  
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  >
                    {locations.map(location => (
                      <option key={location} value={location}>
                        {location === 'all' ? 'All Locations' : location}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.color} rounded-full mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              Meet Our Experts
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Professional 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Connect with our highly skilled real estate professionals who are committed to delivering exceptional results
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center text-green-600">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span className="text-lg font-medium">{filteredAgents.length} {filteredAgents.length === 1 ? 'Agent' : 'Agents'} Available</span>
              </div>
              <div className="w-1 h-6 bg-gray-300"></div>
              <div className="text-gray-600">
                <span className="text-lg font-medium">All Licensed & Ceritfied</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredAgents.map((agent, index) => (
              <div 
                key={agent.id} 
                className="bg-white rounded-3xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 border border-gray-100"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animation: 'fadeInUp 0.8s ease-out forwards'
                }}
              >
                {/* Agent Photo with Enhanced Effects */}
                <div className="relative overflow-hidden h-80">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="w-full h-full object-cover group-hover:scale-125 transition-all duration-700 filter group-hover:brightness-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-6 right-6 flex flex-col space-y-2">
                    {/* Online Status with Pulse */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-400 rounded-full animate-ping"></div>
                      <div className="relative bg-green-500 w-4 h-4 rounded-full border-2 border-white shadow-lg"></div>
                    </div>
                    
                    {/* Rating Badge */}
                    <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl flex items-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                      <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                      <span className="text-sm font-bold text-gray-900">{agent.rating}</span>
                    </div>
                  </div>
                  
                  {/* Top Performance Badge */}
                  <div className="absolute top-6 left-6">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-300">
                      TOP PERFORMER
                    </div>
                  </div>
                  
                  {/* Bottom Info Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl">
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                          <div className="text-lg font-bold text-blue-600">{agent.propertiesSold}</div>
                          <div className="text-xs text-gray-600">Properties</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-green-600">{agent.reviews}</div>
                          <div className="text-xs text-gray-600">Reviews</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-purple-600 text-xs">{agent.totalSales}</div>
                          <div className="text-xs text-gray-600">Sales</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Agent Info */}
                <div className="p-8 relative">
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100/30 to-purple-100/30 rounded-full blur-3xl -z-10"></div>
                  
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">{agent.name}</h3>
                    <p className="text-blue-600 font-semibold mb-3 text-lg">{agent.title}</p>
                    
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                      <span className="font-medium">{agent.location}</span>
                      <span className="mx-3 w-1 h-1 bg-gray-400 rounded-full"></span>
                      <Clock className="w-4 h-4 mr-1 text-green-500" />
                      <span className="font-medium">{agent.experience}</span>
                    </div>
                    
                    {/* Enhanced Specialty Badge */}
                    <div className="mb-4">
                      <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm px-4 py-2 rounded-full font-medium shadow-lg">
                        🏆 {agent.specialty}
                      </span>
                    </div>
                  </div>
                  
                  {/* Bio with Read More */}
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {agent.bio}
                  </p>
                  
                  {/* Languages with Enhanced Design */}
                  <div className="mb-6">
                    <div className="text-xs text-gray-500 mb-2 font-medium flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      LANGUAGES SPOKEN
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {agent.languages.map((lang, index) => (
                        <span key={index} className="bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 text-xs px-3 py-1 rounded-full transition-colors duration-300 cursor-default">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Enhanced Contact Buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 text-sm flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </button>
                    <button className="border-2 border-blue-600 text-blue-600 py-3 px-4 rounded-xl font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 text-sm flex items-center justify-center transform hover:scale-105">
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </button>
                  </div>
                  
                  {/* WhatsApp Button */}
                  <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-xl font-medium hover:from-green-700 hover:to-green-800 transition-all duration-300 text-sm flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105 mb-4">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp Chat
                  </button>
                </div>
                
                {/* Enhanced Detailed Info Panel */}
                <div className="bg-gradient-to-r from-gray-50 to-blue-50/50 px-8 py-6 border-t">
                  <details className="group/details">
                    <summary className="flex items-center justify-between cursor-pointer list-none py-2 px-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                      <span className="text-sm font-semibold text-gray-700 flex items-center">
                        <Award className="w-4 h-4 mr-2 text-blue-600" />
                        View Professional Details
                      </span>
                      <ChevronDown className="w-5 h-5 text-gray-500 group-open/details:rotate-180 transition-transform duration-300" />
                    </summary>
                    
                    <div className="mt-6 space-y-4 animate-in slide-in-from-top-4 duration-300">
                      {/* Certifications */}
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center">
                          <Shield className="w-4 h-4 mr-2 text-blue-600" />
                          CERTIFICATIONS & LICENSES
                        </h4>
                        <div className="space-y-2">
                          {agent.certifications.map((cert, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-600 bg-green-50 p-2 rounded-lg">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {cert}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Achievements */}
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center">
                          <Award className="w-4 h-4 mr-2 text-yellow-600" />
                          AWARDS & ACHIEVEMENTS
                        </h4>
                        <div className="space-y-2">
                          {agent.achievements.map((achievement, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-600 bg-yellow-50 p-2 rounded-lg">
                              <Award className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0" />
                              {achievement}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Contact Info */}
                      <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-500">
                        <h4 className="text-sm font-bold text-gray-700 mb-3">CONTACT INFORMATION</h4>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors duration-300">
                            <Phone className="w-4 h-4 mr-3 text-blue-500" />
                            <a href={`tel:${agent.phone}`} className="hover:underline">{agent.phone}</a>
                          </div>
                          <div className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors duration-300">
                            <Mail className="w-4 h-4 mr-3 text-blue-500" />
                            <a href={`mailto:${agent.email}`} className="hover:underline">{agent.email}</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>
          
          {/* No Results with Enhanced Design */}
          {filteredAgents.length === 0 && (
            <div className="text-center py-16">
              <div className="relative mx-auto mb-8 w-32 h-32">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full animate-pulse"></div>
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                  <Users className="w-12 h-12 text-gray-400" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No agents found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters to find the perfect agent for your needs.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpecialty('all');
                  setSelectedLocation('all');
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors duration-300 inline-flex items-center"
              >
                <Filter className="w-4 h-4 mr-2" />
                Clear All Filters
              </button>
            </div>
          )}
          
          {/* Show More Button when filtered */}
          {filteredAgents.length > 0 && filteredAgents.length < agents.length && (
            <div className="text-center mt-12">
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpecialty('all');
                  setSelectedLocation('all');
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Show All {agents.length} Agents
                <Users className="w-5 h-5 ml-2" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Our Agents */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Agents?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our team combines expertise, integrity, and personalized service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Shield className="w-12 h-12" />,
                title: 'Licensed & Certified',
                description: 'All our agents are fully licensed and certified professionals with ongoing training.',
                color: 'bg-blue-600'
              },
              {
                icon: <Clock className="w-12 h-12" />,
                title: 'Available 24/7',
                description: 'Round-the-clock availability to assist you with urgent property needs.',
                color: 'bg-green-600'
              },
              {
                icon: <TrendingUp className="w-12 h-12" />,
                title: 'Market Expertise',
                description: 'Deep local market knowledge and data-driven insights for better decisions.',
                color: 'bg-purple-600'
              },
              {
                icon: <Award className="w-12 h-12" />,
                title: 'Proven Results',
                description: 'Track record of successful transactions and satisfied clients.',
                color: 'bg-yellow-600'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className={`inline-flex items-center justify-center w-20 h-20 ${feature.color} text-white rounded-full mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work with Our Experts?</h2>
          <p className="text-xl mb-8 opacity-90">
            Connect with our professional agents for personalized property consultation and expert guidance.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-white text-blue-900 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl">
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-blue-900 transition-all duration-300 inline-flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Call: +91-9000090000
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Agents;