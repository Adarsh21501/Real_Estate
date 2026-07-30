import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bed, Bath, Square, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import Agents from "./Agents.jsx";

function RentDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const property = state?.property;

  if (!property) {
    return (
      <h2 className="text-center text-red-500 mt-10 text-2xl font-semibold">
        Property not found
      </h2>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> Back
      </button>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Property Image */}
        <div className="md:w-1/2 rounded-2xl overflow-hidden shadow-lg">
          <img
            src={property.img}
            alt={property.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Property Details */}
        <div className="md:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {property.name}
            </h1>
            <p className="text-2xl text-blue-600 font-semibold mb-4">
              {property.price}
            </p>

            <div className="flex items-center text-gray-600 mb-4 space-x-4">
              <div className="flex items-center">
                <Bed className="w-5 h-5 mr-1 text-gray-500" /> 2 Beds
              </div>
              <div className="flex items-center">
                <Bath className="w-5 h-5 mr-1 text-gray-500" /> 1 Bath
              </div>
              <div className="flex items-center">
                <Square className="w-5 h-5 mr-1 text-gray-500" /> 900 sq ft
              </div>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
              vehicula ex eu gravida convallis. Pellentesque habitant morbi
              tristique senectus et netus et malesuada fames ac turpis egestas.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/agents"><button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Contact Agent
            </button>
            </Link>
            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-colors">
              Schedule Visit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RentDetails;
