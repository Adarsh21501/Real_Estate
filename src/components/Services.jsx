import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  TrendingUp, 
  Shield, 
  Search, 
  FileText, 
  Calculator, 
  Users, 
  Award, 
  CheckCircle, 
  ArrowRight, 
  Phone, 
  Mail, 
  Clock, 
  Star,
  Building,
  Key,
  Handshake,
  Target,
  BarChart3,
  PiggyBank,
  Eye,
  Zap,
  Globe,
  Sparkles
} from 'lucide-react';

function Services() {
  const [activeService, setActiveService] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [countUp, setCountUp] = useState({ clients: 0, properties: 0, years: 0, rating: 0 });
  const [particlePositions, setParticlePositions] = useState([]);
  const observerRef = useRef();

  // Generate floating particles
  useEffect(() => {
    const particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
    setParticlePositions(particles);
  }, []);

  // Animate particles
  useEffect(() => {
    const animateParticles = () => {
      setParticlePositions(prev => prev.map(particle => ({
        ...particle,
        y: particle.y > 100 ? -5 : particle.y + particle.speed,
      })));
    };

    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, []);

  // Mouse tracking for interactive elements
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Count up animation for stats
  useEffect(() => {
    const targets = { clients: 1000, properties: 500, years: 15, rating: 4.9 };
    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    const timer = setInterval(() => {
      setCountUp(prev => ({
        clients: Math.min(prev.clients + targets.clients / steps, targets.clients),
        properties: Math.min(prev.properties + targets.properties / steps, targets.properties),
        years: Math.min(prev.years + targets.years / steps, targets.years),
        rating: Math.min(prev.rating + targets.rating / steps, targets.rating),
      }));
    }, increment);

    setTimeout(() => clearInterval(timer), duration);
    return () => clearInterval(timer);
  }, [isVisible.stats]);

  const mainServices = [
    {
      id: 1,
      icon: <Home className="w-8 h-8" />,
      title: 'Property Sales',
      subtitle: 'Buy & Sell Properties',
      description: 'Expert guidance for buying and selling residential and commercial properties with comprehensive market analysis and professional support throughout the entire process.',
      features: [
        'AI-Powered Property Valuation',
        'Virtual Reality Property Tours',
        '360° Property Photography',
        'Smart Contract Integration',
        'Blockchain Documentation',
        'Instant Market Analytics'
      ],
      process: [
        'AI Property Assessment',
        'Dynamic Pricing Strategy',
        'Digital Marketing Campaign',
        'Virtual Showings & Tours',
        'Smart Documentation',
        'Seamless Digital Handover'
      ],
      bgColor: 'from-blue-500 via-purple-500 to-pink-500',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { success: '98%', avgDays: '12', clients: '450+' }
    },
    {
      id: 2,
      icon: <Key className="w-8 h-8" />,
      title: 'Smart Rentals',
      subtitle: 'Next-Gen Rental Solutions',
      description: 'Revolutionary rental services powered by IoT and smart technology for seamless property management and tenant experience.',
      features: [
        'IoT Property Monitoring',
        'Smart Lock Integration',
        'Automated Rent Collection',
        'AI Tenant Matching',
        'Predictive Maintenance',
        'Digital Lease Management'
      ],
      process: [
        'Smart Property Setup',
        'AI-Powered Tenant Screening',
        'Digital Lease Execution',
        'IoT Move-in Process',
        'Automated Management',
        'Smart Lease Renewal'
      ],
      bgColor: 'from-green-400 via-blue-500 to-purple-600',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { properties: '200+', satisfaction: '99%', avgTime: '24h' }
    },
    {
      id: 3,
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'AI Investment Advisory',
      subtitle: 'Data-Driven Investment Strategies',
      description: 'Revolutionary investment platform using machine learning and big data analytics to predict market trends and optimize portfolio performance.',
      features: [
        'Machine Learning Predictions',
        'Real-time Market Analysis',
        'Risk Assessment Algorithms',
        'Portfolio Optimization',
        'Automated Diversification',
        'Predictive ROI Modeling'
      ],
      process: [
        'AI Goal Analysis',
        'Big Data Market Research',
        'ML Property Identification',
        'Algorithmic ROI Calculation',
        'Automated Execution',
        'AI Performance Monitoring'
      ],
      bgColor: 'from-purple-500 via-pink-500 to-red-500',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { avgROI: '24%', accuracy: '94%', portfolio: '₹50Cr+' }
    },
    {
      id: 4,
      icon: <Shield className="w-8 h-8" />,
      title: 'Blockchain Legal',
      subtitle: 'Future-Proof Legal Solutions',
      description: 'Next-generation legal services utilizing blockchain technology for secure, transparent, and immutable property transactions.',
      features: [
        'Blockchain Title Records',
        'Smart Contract Automation',
        'Digital Identity Verification',
        'Immutable Documentation',
        'Crypto Payment Integration',
        'Decentralized Dispute Resolution'
      ],
      process: [
        'Digital Identity Setup',
        'Blockchain Verification',
        'Smart Contract Creation',
        'Automated Documentation',
        'Decentralized Registration',
        'Ongoing Blockchain Support'
      ],
      bgColor: 'from-red-500 via-orange-500 to-yellow-500',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      stats: { security: '100%', speed: '90%', cost: '-40%' }
    }
  ];

  const futuristicServices = [
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'AR/VR Property Tours',
      description: 'Immersive virtual reality experiences and augmented reality property visualization.',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Property Analysis',
      description: 'Lightning-fast AI-powered property evaluation and market analysis in real-time.',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Property Network',
      description: 'International property portfolio management with multi-currency support.',
      color: 'from-green-400 to-teal-500'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Smart Property Matching',
      description: 'AI-powered property recommendations based on lifestyle and preference analysis.',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Digital Twin Properties',
      description: 'Create digital replicas of properties for maintenance and optimization.',
      color: 'from-indigo-400 to-purple-500'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Predictive Analytics',
      description: 'Advanced forecasting models for property values and market movements.',
      color: 'from-pink-400 to-red-500'
    }
  ];

  const dynamicTestimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Tech Entrepreneur',
      content: 'The AI-powered investment advisory transformed my portfolio. 40% ROI in just 8 months!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      investment: '₹2.5Cr',
      growth: '+40%'
    },
    {
      name: 'Priya Sharma',
      role: 'Digital Nomad',
      content: 'The VR property tours saved me countless trips. Found my dream home virtually!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      property: 'Luxury Villa',
      saved: '15 days'
    },
    {
      name: 'Amit Patel',
      role: 'Blockchain Developer',
      content: 'Smart contracts made my property purchase completely transparent and secure.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      transaction: 'Commercial Space',
      security: '100%'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Floating Particles Background */}
      <div className="fixed inset-0 pointer-events-none">
        {particlePositions.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
            }}
          />
        ))}
      </div>

      {/* Dynamic Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div 
            className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{
              left: `${mousePosition.x * 0.01}px`,
              top: `${mousePosition.y * 0.01}px`,
              transform: 'translate(-50%, -50%)',
            }}
          />
          <div 
            className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{
              right: `${mousePosition.x * 0.005}px`,
              bottom: `${mousePosition.y * 0.005}px`,
              transform: 'translate(50%, 50%)',
            }}
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Future<span className="text-white">Services</span>
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-8 animate-pulse"></div>
          </div>
          
          <p className="text-2xl md:text-3xl mb-12 max-w-4xl mx-auto opacity-90 leading-relaxed">
            Experience the next generation of real estate with 
            <span className="text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text font-bold"> AI-powered solutions</span>,
            <span className="text-transparent bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text font-bold"> blockchain technology</span>, and
            <span className="text-transparent bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text font-bold"> immersive experiences</span>
          </p>
          
          {/* Dynamic Stats Counter */}
          <div id="stats" ref={el => el && observerRef.current?.observe(el)} className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {[
              { value: Math.floor(countUp.clients), label: 'Happy Clients', suffix: '+', color: 'from-blue-400 to-purple-400' },
              { value: Math.floor(countUp.properties), label: 'Properties Sold', suffix: '+', color: 'from-green-400 to-teal-400' },
              { value: Math.floor(countUp.years), label: 'Years Experience', suffix: '+', color: 'from-yellow-400 to-orange-400' },
              { value: countUp.rating.toFixed(1), label: 'AI Accuracy', suffix: '/5', color: 'from-pink-400 to-red-400' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {['AI-Powered', 'Blockchain Secured', 'VR/AR Ready', 'IoT Integrated'].map((badge, index) => (
              <div key={index} className="px-6 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-400/30 backdrop-blur-sm">
                <CheckCircle className="w-4 h-4 mr-2 text-green-400 inline" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Service Cards */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              Revolutionary Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Powered by cutting-edge technology and innovative solutions
            </p>
          </div>

          {/* Interactive Service Selector */}
          <div className="flex flex-wrap justify-center mb-12 gap-4">
            {mainServices.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`group relative px-8 py-4 rounded-full font-medium transition-all duration-500 transform hover:scale-105 ${
                  activeService === index
                    ? `bg-gradient-to-r ${service.bgColor} text-white shadow-2xl`
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="transform group-hover:rotate-12 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <span>{service.title}</span>
                </div>
                {activeService === index && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-bounce"></div>
                )}
              </button>
            ))}
          </div>

          {/* Dynamic Service Content */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-8 lg:p-12 border border-gray-700/50 backdrop-blur-sm">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div>
                    <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${mainServices[activeService].bgColor} rounded-2xl mb-6 transform hover:rotate-6 transition-all duration-300`}>
                      <div className="transform scale-125">
                        {mainServices[activeService].icon}
                      </div>
                    </div>
                    <h3 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      {mainServices[activeService].title}
                    </h3>
                    <p className={`text-xl mb-6 font-medium bg-gradient-to-r ${mainServices[activeService].bgColor} bg-clip-text text-transparent`}>
                      {mainServices[activeService].subtitle}
                    </p>
                  </div>
                  
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {mainServices[activeService].description}
                  </p>
                  
                  {/* Stats Display */}
                  <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-r from-gray-800/30 to-gray-900/30 rounded-2xl border border-gray-700/30">
                    {Object.entries(mainServices[activeService].stats).map(([key, value], index) => (
                      <div key={index} className="text-center">
                        <div className={`text-2xl font-bold bg-gradient-to-r ${mainServices[activeService].bgColor} bg-clip-text text-transparent`}>
                          {value}
                        </div>
                        <div className="text-xs text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-white mb-4 flex items-center text-lg">
                        <Sparkles className="w-5 h-5 text-yellow-400 mr-2" />
                        Advanced Features
                      </h4>
                      <div className="space-y-3">
                        {mainServices[activeService].features.map((feature, index) => (
                          <div key={index} className="flex items-center text-gray-300 group hover:text-white transition-colors duration-300">
                            <div className={`w-2 h-2 bg-gradient-to-r ${mainServices[activeService].bgColor} rounded-full mr-3 group-hover:scale-125 transition-transform duration-300`}></div>
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold text-white mb-4 flex items-center text-lg">
                        <Target className="w-5 h-5 text-blue-400 mr-2" />
                        Smart Process
                      </h4>
                      <div className="space-y-3">
                        {mainServices[activeService].process.map((step, index) => (
                          <div key={index} className="flex items-center text-gray-300 group hover:text-white transition-colors duration-300">
                            <div className={`w-8 h-8 bg-gradient-to-r ${mainServices[activeService].bgColor} rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 group-hover:scale-110 transition-transform duration-300`}>
                              {index + 1}
                            </div>
                            <span className="text-sm">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <img
                    src={mainServices[activeService].image}
                    alt={mainServices[activeService].title}
                    className="relative rounded-2xl shadow-2xl w-full h-96 object-cover transform group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute -bottom-8 -right-8 bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-xl shadow-xl border border-gray-700">
                    <div className="text-2xl font-bold text-green-400 mb-1">Live</div>
                    <div className="text-sm text-gray-400">AI Monitoring</div>
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mt-2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Futuristic Additional Services */}
      <section className="py-20 bg-gradient-to-b from-transparent to-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Next-Gen Solutions
            </h2>
            <p className="text-xl text-gray-300">
              Cutting-edge technology meets real estate innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {futuristicServices.map((service, index) => (
              <div 
                key={index} 
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-8 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-800/30 rounded-2xl"></div>
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transform transition-all duration-500 shadow-lg`}>
                    <div className="text-white transform scale-110">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  {/* Animated border effect */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-20 blur-xl`}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Testimonials */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Success Stories
            </h2>
            <p className="text-xl text-gray-300">
              Real results from our innovative approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dynamicTestimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-2xl p-8 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500 transform hover:-translate-y-2 backdrop-blur-sm"
              >
                <div className="flex items-center mb-6">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full mr-4 border-2 border-blue-400/50 group-hover:border-blue-400 transition-all duration-300"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-gray-800 flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-gray-800" />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-white text-lg">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-300 italic mb-6 group-hover:text-white transition-colors duration-300">
                  "{testimonial.content}"
                </p>
                
                {/* Dynamic Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700/50">
                  {Object.entries(testimonial).slice(4, 6).map(([key, value], idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-lg font-bold text-blue-400">{value}</div>
                      <div className="text-xs text-gray-500 capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            Ready for the Future?
          </h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join thousands of satisfied clients who've experienced the future of real estate. 
            Get started with our AI-powered platform today.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8 mb-12">
            <button className="group relative bg-gradient-to-r from-blue-500 to-purple-600 text-white px-10 py-5 rounded-2xl font-medium transition-all duration-500 transform hover:scale-110 hover:shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center">
                <Phone className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-lg">Start AI Consultation</span>
              </div>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/20 to-purple-600/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            </button>
            
            <button className="group relative border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-medium transition-all duration-500 transform hover:scale-110 hover:bg-white hover:text-gray-900 backdrop-blur-sm">
              <div className="flex items-center">
                <Mail className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-lg">Book VR Tour</span>
              </div>
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: <Zap className="w-6 h-6" />, text: 'Instant Response', color: 'from-yellow-400 to-orange-500' },
              { icon: <Shield className="w-6 h-6" />, text: 'Blockchain Secured', color: 'from-green-400 to-teal-500' },
              { icon: <Eye className="w-6 h-6" />, text: 'VR/AR Ready', color: 'from-purple-400 to-pink-500' },
              { icon: <TrendingUp className="w-6 h-6" />, text: 'AI Optimized', color: 'from-blue-400 to-cyan-500' }
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center space-y-3 group">
                <div className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white group-hover:scale-110 transform transition-all duration-300 shadow-lg`}>
                  {item.icon}
                </div>
                <span className="text-gray-200 group-hover:text-white transition-colors duration-300">{item.text}</span>
              </div>
            ))}
          </div>
          
          {/* Live indicators */}
          <div className="mt-12 flex justify-center items-center space-x-8 text-sm text-gray-400">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span>AI System Online</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse mr-2"></div>
              <span>24/7 Support Active</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse mr-2"></div>
              <span>Blockchain Network Live</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;