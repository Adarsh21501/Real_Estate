 import React, { useState, useEffect } from 'react';
import { Search, Star, Users, Award, ChevronRight, MapPin, Bed, Bath, Square, Heart, Phone, Mail, ArrowRight, TrendingUp, Shield, Clock } from 'lucide-react';
import { Link } from "react-router-dom";

import Rent  from './properties/Rent.jsx';



function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchType, setSearchType] = useState('buy');

  // Hero slider images
  const heroImages = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80'
  ];

  // Featured properties data
  const featuredProperties = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹2,50,00,000',
      title: 'Luxury Villa in Prime Location',
      location: 'Koramangala, Bangalore',
      beds: 4,
      baths: 3,
      area: '2400 sq ft',
      type: 'sale'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹45,000/month',
      title: 'Modern Apartment',
      location: 'Indiranagar, Bangalore',
      beds: 2,
      baths: 2,
      area: '1200 sq ft',
      type: 'rent'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹1,80,00,000',
      title: 'Cozy Family Home',
      location: 'Whitefield, Bangalore',
      beds: 3,
      baths: 2,
      area: '1800 sq ft',
      type: 'sale'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: '₹3,20,00,000',
      title: 'Penthouse with City View',
      location: 'UB City, Bangalore',
      beds: 3,
      baths: 3,
      area: '2800 sq ft',
      type: 'sale'
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: <Award className="w-8 h-8" />, number: '500+', label: 'Properties Sold' },
    { icon: <Users className="w-8 h-8" />, number: '1000+', label: 'Happy Clients' },
    { icon: <Award className="w-8 h-8" />, number: '15+', label: 'Years Experience' },
    { icon: <Star className="w-8 h-8" />, number: '4.9', label: 'Customer Rating' }
  ];

  const services = [
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Property Sales',
      description: 'Expert guidance for buying and selling residential and commercial properties with market insights.',
      features: ['Market Analysis', 'Property Valuation', 'Legal Support']
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Investment Advisory',
      description: 'Strategic investment consultation to maximize your real estate portfolio returns.',
      features: ['ROI Analysis', 'Market Trends', 'Portfolio Management']
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Legal Services',
      description: 'Complete legal support for property transactions, documentation, and compliance.',
      features: ['Document Verification', 'Title Search', 'Registration Support']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Hero ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
          ))}
        </div>

        {/* Hero Content */}
       <div
  className="relative h-screen bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('https://irp.cdn-website.com/3ab2477c/dms3rep/multi/4+-BerglundMillCreek_Dusk+Drone+South+West.jpg')" }}
>
  {/* Optional dark overlay for better text visibility */}
  <div className="absolute inset-0 bg-black/40"></div>

  <div className="relative z-10 h-full flex items-center">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div className="text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          Find Your
          <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            {" "}Dream Home
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
          Discover premium properties with CrownEnterprizes - Your trusted partner in real estate excellence
        </p>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 shadow-2xl">
          <div className="flex flex-wrap justify-center mb-4">
            {["buy", "rent", "sell"].map((type) => (
              <button
                key={type}
                onClick={() => setSearchType(type)}
                className={`px-6 py-2 mx-2 mb-2 rounded-full font-medium capitalize transition-all duration-300 ${
                  searchType === type
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <select className="w-full px-4 py-3 bg-green-600 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Location</option>
                <option>Andhra Pradesh</option>
                <option>Telangana</option>
                <option>Tamilnadu</option>
                <option>Karnataka</option>
                <option>Kerala</option>
                <option>Maharashtra</option>
              </select>
            </div>

            <div className="flex-1">
              <select className="w-full px-4 py-3 bg-green-600 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Property Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Commercial</option>
              </select>
            </div>

            <div className="flex-1">
              <select className="w-full px-4 py-3 bg-green-600 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Budget Range</option>
                <option>Under ₹50L</option>
                <option>₹50L - ₹1Cr</option>
                <option>₹1Cr - ₹2Cr</option>
                <option>Above ₹2Cr</option>
              </select>
            </div>

            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl">
              <Search className="w-5 h-5 mr-2" />
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      property.type === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      For {property.type === 'sale' ? 'Sale' : 'Rent'}
                    </span>
                  </div>
                  <button className="absolute top-4 right-4 w-8 h-8 bg-white bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-300">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{property.price}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{property.title}</h3>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Bed className="w-4 h-4 mr-1" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center">
                      <Bath className="w-4 h-4 mr-1" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="w-4 h-4 mr-1" />
                      <span>{property.area}</span>
                    </div>
                  </div>
                  
                  <Link to={`/property/${property.id}`}
                  state={{property}}>

                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-300">
                    View Details
                  </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
           <Link to="/rent"><button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300 inline-flex items-center">
              View All Properties
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            </Link> 
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive real estate solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center group p-8 rounded-2xl hover:bg-blue-50 transition-all duration-300">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 text-blue-600 rounded-full mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-gray-600 flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-blue-600 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors duration-300">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Why Choose CrownEnterprizes?</h2>
              <p className="text-xl mb-8 opacity-90">
                With over 15 years of experience in the real estate industry, we've helped thousands of families find their perfect homes.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Trusted & Reliable</h3>
                    <p className="opacity-90">Licensed professionals with proven track record and transparent processes.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                    <p className="opacity-90">Round-the-clock assistance for all your real estate needs and queries.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Market Expertise</h3>
                    <p className="opacity-90">Deep local market knowledge and data-driven insights for better decisions.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Modern house"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-white text-gray-900 p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-sm">Client Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Find Your Dream Property?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Get in touch with our expert team for a free consultation and personalized property recommendations.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl">
              <Phone className="w-5 h-5 mr-2" />
              Call Now: +91-9000090000
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 inline-flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              Email Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;