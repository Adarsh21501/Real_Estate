import React, { useState, useEffect } from 'react';
import { Search, MapPin, Bed, Bath, Square, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';


function Buy() {
  const [searchType] = useState('buy');
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2053&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2075&q=80'
  ];

  const propertiesForSale = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      price: '₹2,50,00,000',
      title: 'Luxury Villa in Prime Location',
      location: 'Koramangala, Bangalore',
      beds: 4,
      baths: 3,
      area: '2400 sq ft'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=800&q=80',
      price: '₹1,80,00,000',
      title: 'Cozy Family Home',
      location: 'Whitefield, Bangalore',
      beds: 3,
      baths: 2,
      area: '1800 sq ft'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      price: '₹3,20,00,000',
      title: 'Penthouse with City View',
      location: 'UB City, Bangalore',
      beds: 3,
      baths: 3,
      area: '2800 sq ft'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">
  {/* Background Image Slider with Zoom Animation */}
  <div className="absolute inset-0">
    {heroImages.map((img, index) => (
      <div
        key={index}
        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
          index === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
        }`}
        style={{
          transition: 'opacity 1s ease-in-out, transform 8s ease-in-out',
        }}
      >
        <img
          src={img}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent"></div>
      </div>
    ))}
  </div>

  {/* Foreground Content */}
  <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
    <div>
      <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
        Buy Your <span className="text-blue-400">Dream Home</span>
      </h1>
      <p className="text-lg max-w-2xl mx-auto mb-6 opacity-90">
        Explore a curated collection of premium properties available for sale.
      </p>

      {/* Glass Search Bar */}
      <div className="backdrop-blur-md bg-white/20 p-4 rounded-xl shadow-xl flex flex-col md:flex-row gap-4 max-w-4xl mx-auto border border-white/30">
        <select className="flex-1 px-4 py-3 bg-green-600 border border-white/40 rounded-lg text-white">
          <option>Location</option>
          <option>Andhra Pradesh</option>
          <option>Telangana</option>
          <option>Tamil Nadu</option>
          <option>Karnataka</option>
        </select>
        <select className="flex-1 px-4 py-3 bg-green-600 border border-white/40 rounded-lg text-white">
          <option>Property Type</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Commercial</option>
        </select>
        <select className="flex-1 px-4 py-3 bg-green-600 border border-white/40 rounded-lg text-white">
          <option>Budget Range</option>
          <option>Under ₹50L</option>
          <option>₹50L - ₹1Cr</option>
          <option>₹1Cr - ₹2Cr</option>
          <option>Above ₹2Cr</option>
        </select>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center hover:bg-blue-700 transition-all">
          <Search className="w-5 h-5 mr-2" /> Search
        </button>
      </div>
    </div>
  </div>
</section>

  
      {/* Properties List */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Properties for Sale</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {propertiesForSale.map((property) => (
              <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <div className="relative">
                  <img src={property.image} alt={property.title} className="w-full h-56 object-cover" />
                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-gray-100">
                    <Heart className="w-4 h-4 text-red-500" />
                  </button>
                </div>
                <div className="p-5">
                  <div className="text-2xl font-bold text-blue-600">{property.price}</div>
                  <h3 className="text-lg font-semibold">{property.title}</h3>
                  <div className="flex items-center text-gray-500 text-sm mt-2">
                    <MapPin className="w-4 h-4 mr-1" /> {property.location}
                  </div>
                  <div className="flex justify-between text-gray-500 text-sm mt-4">
                    <span className="flex items-center"><Bed className="w-4 h-4 mr-1" /> {property.beds} Beds</span>
                    <span className="flex items-center"><Bath className="w-4 h-4 mr-1" /> {property.baths} Baths</span>
                    <span className="flex items-center"><Square className="w-4 h-4 mr-1" /> {property.area}</span>
                  </div>

                  <Link to="/viewDetails" state={{ property }}>
                    <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center">
                    View Details <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </Link>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Buy;
