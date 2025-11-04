import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">MomCare</h1>
            </div>
            <div className="flex gap-4">
              <Link to="/login">
                <Button variant="secondary">Login</Button>
              </Link>
              <Link to="/signup">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Complete Maternal & Child Healthcare
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your trusted platform for pregnancy care, hospital recommendations, and comprehensive
            newborn health tracking. From pregnancy to childhood, we're with you every step.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/signup">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="secondary">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">👩‍⚕️</div>
            <h3 className="text-xl font-semibold mb-2">For Pregnant Women</h3>
            <p className="text-gray-600">
              Complete profile management, hospital recommendations based on your location, and
              easy registration for checkups.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">🏥</div>
            <h3 className="text-xl font-semibold mb-2">Hospital Dashboard</h3>
            <p className="text-gray-600">
              Efficient baby registration system for hospital executives with comprehensive
              record management.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-4xl mb-4">👶</div>
            <h3 className="text-xl font-semibold mb-2">Baby Health Tracking</h3>
            <p className="text-gray-600">
              Automated notifications for checkups, vaccinations, and medical milestones for your
              newborn.
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose MomCare?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <span className="text-green-600 text-2xl mr-4">✓</span>
              <div>
                <h4 className="font-semibold text-lg mb-1">Smart Hospital Recommendations</h4>
                <p className="text-gray-600">
                  Find the best hospitals near you based on specializations, ratings, and distance.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 text-2xl mr-4">✓</span>
              <div>
                <h4 className="font-semibold text-lg mb-1">Comprehensive Baby Records</h4>
                <p className="text-gray-600">
                  Complete health records from birth including weight, height, blood group, and more.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 text-2xl mr-4">✓</span>
              <div>
                <h4 className="font-semibold text-lg mb-1">Timely Notifications</h4>
                <p className="text-gray-600">
                  Never miss important checkups, vaccinations, or medical appointments.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-green-600 text-2xl mr-4">✓</span>
              <div>
                <h4 className="font-semibold text-lg mb-1">Secure & Private</h4>
                <p className="text-gray-600">
                  Your health information is protected with industry-standard security measures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 MomCare. All rights reserved.</p>
            <p className="mt-2">Empowering mothers and securing the future of children.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
