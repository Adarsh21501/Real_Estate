import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { 
  Award, Users, TrendingUp, Shield, Clock, Star, CheckCircle, Target, Heart,
  MapPin, Phone, Mail, Linkedin, ArrowRight, Calendar, Building, Home
} from 'lucide-react';

function About() {
  const stats = [
    { icon: <Building className="w-8 h-8" />, number: 500, label: 'Properties Sold', color: 'bg-blue-100 text-blue-600', suffix: '+' },
    { icon: <Users className="w-8 h-8" />, number: 1000, label: 'Happy Clients', color: 'bg-green-100 text-green-600', suffix: '+' },
    { icon: <Calendar className="w-8 h-8" />, number: 15, label: 'Years Experience', color: 'bg-purple-100 text-purple-600', suffix: '+' },
    { icon: <Star className="w-8 h-8" />, number: 4.9, label: 'Customer Rating', color: 'bg-yellow-100 text-yellow-600', suffix: '' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 40 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.color} rounded-full mb-4 shadow-lg`}>
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  <CountUp end={stat.number} duration={2} suffix={stat.suffix} />
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Example Team Section Animation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Experienced professionals dedicated to your success</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default About;
