import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const bgImages = [
  "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg", // Modern office
  "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg", // City skyline
  "https://images.pexels.com/photos/37347/office-sitting-room-executive-sitting.jpg", // Corporate meeting room
  "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg", // Business team
];

const properties = [
  {
    id: 1,
    name: "Premium Office Space",
    location: "Bengaluru, Karnataka",
    price: "₹1,50,000/month",
    img: "https://images.pexels.com/photos/1181400/pexels-photo-1181400.jpeg",
  },
  {
    id: 2,
    name: "Retail Shop Space",
    location: "Hyderabad, Telangana",
    price: "₹75,000/month",
    img: "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg",
  },
  {
    id: 3,
    name: "Warehouse Facility",
    location: "Chennai, Tamil Nadu",
    price: "₹2,00,000/month",
    img: "https://images.pexels.com/photos/4483776/pexels-photo-4483776.jpeg",
  },
];

function Commercial() {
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

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Discover <span className="text-yellow-400">Commercial Spaces</span>
          </h1>
          <p className="text-lg md:text-2xl max-w-2xl mb-8">
            Explore premium offices, retail spaces, and warehouses for your
            business growth.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-lg text-lg font-semibold shadow-lg transition">
            View Listings
          </button>
        </div>
      </div>

      {/* Commercial Properties Section */}
      <div className="bg-gray-100 py-16 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Available Commercial Properties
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
                <p className="text-yellow-600 font-semibold mb-4">
                  {property.price}
                </p>
               <Link to="/rentDetails" state={{ property }}>
                <button
                  onClick={() => handleBooking(property.name)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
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

export default Commercial;
