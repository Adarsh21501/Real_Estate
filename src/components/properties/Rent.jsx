import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


const bgImages = [
  "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg", // Apartment interior
  "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",   // Modern home exterior
  "https://images.pexels.com/photos/259957/pexels-photo-259957.jpeg",   // Living room
  "https://images.pexels.com/photos/7031402/pexels-photo-7031402.jpeg", // Stylish apartment
];

const properties = [
  {
    id: 1,
    name: "Modern 2BHK Apartment",
    location: "Hyderabad, Telangana",
    price: "₹25,000/month",
    img: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"
  },
  {
    id: 2,
    name: "Luxury Villa",
    location: "Bengaluru, Karnataka",
    price: "₹60,000/month",
    img: "https://images.pexels.com/photos/259950/pexels-photo-259950.jpeg"
  },
  {
    id: 3,
    name: "Cozy 1BHK",
    location: "Chennai, Tamil Nadu",
    price: "₹15,000/month",
    img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
  }
];

function Rent() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleBooking = (propertyName) => {
    alert(`You have booked: ${propertyName}`);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        {bgImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              idx === current ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ))}

        {/* Hero Text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Find Your Perfect <span className="text-blue-400">Rental Home</span>
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mb-8">
            Discover beautiful homes and apartments for rent — modern, affordable, and ready to move in.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-semibold shadow-lg transition">
            Browse Rentals
          </button>
        </div>
      </div>

      {/* Properties Section */}
      <div className="bg-gray-100 py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Available Rentals
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden text-gray-800"
            >
              <img
                src={property.img}
                alt={property.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h2 className="text-xl font-bold mb-2">{property.name}</h2>
                <p className="text-gray-600 mb-2">{property.location}</p>
                <p className="text-blue-600 font-semibold mb-4">
                  {property.price}
                </p>
                <Link to="/rentDetails" state={{ property }}>

                <button
                  onClick={() => handleBooking(property.name)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  Book Now
                </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Rent;
