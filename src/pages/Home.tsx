import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-3xl">👶</span>
              <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-pink-600 bg-clip-text text-transparent">
                BirthBridge
              </h1>
            </div>
            <div className="flex gap-4">
              <Link to="/patient-lookup">
                <Button variant="secondary" size="md" icon="👩">
                  Patient
                </Button>
              </Link>
              <Button
                onClick={() => navigate("/health-worker/login")}
                size="md"
                icon="👨‍⚕️"
              >
                Health Worker
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="mb-6 animate-bounce">
            <span className="text-7xl">🤰</span>
          </div>
          <h1 className="text-6xl font-black text-gray-900 mb-6 leading-tight">
            Your Complete Maternal &<br />
            <span className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Newborn Health Companion
            </span>
          </h1>
          <p className="text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Healthcare workers can register mothers, track pregnancies, record
            deliveries, and manage newborn vaccinations. Mothers can view health
            records, get reminders, and access care tips.
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <Button
              size="xl"
              onClick={() => navigate("/patient-lookup")}
              icon="👩‍🤰"
            >
              I'm a Patient
            </Button>
            <Button
              size="xl"
              variant="outline"
              onClick={() => navigate("/health-worker/login")}
              icon="👨‍⚕️"
            >
              I'm a Health Worker
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          <Card variant="highlight" icon="📱" title="Mobile Friendly">
            <p className="text-gray-600">
              Works seamlessly on smartphones, tablets, and desktops. Access
              your health information anytime, anywhere.
            </p>
          </Card>

          <Card variant="success" icon="🔒" title="Secure & Private">
            <p className="text-gray-600">
              Your personal health data is protected with modern security. Only
              you and your healthcare provider can access it.
            </p>
          </Card>

          <Card variant="warning" icon="⚡" title="Fast & Reliable">
            <p className="text-gray-600">
              Works on low bandwidth. Optimized for rural areas with limited
              internet connectivity.
            </p>
          </Card>

          <Card variant="success" icon="📊" title="Health Tracking">
            <p className="text-gray-600">
              Record BP, hemoglobin, weight, symptoms. Get automated risk alerts
              and health recommendations.
            </p>
          </Card>

          <Card variant="highlight" icon="👶" title="Vaccination Schedule">
            <p className="text-gray-600">
              Automatic vaccination schedule generation. SMS reminders for
              overdue vaccines. Track baby health milestones.
            </p>
          </Card>

          <Card variant="warning" icon="🎯" title="Smart Insights">
            <p className="text-gray-600">
              Trimester-wise pregnancy tips. Baby care guidelines. Risk
              assessment from vital signs.
            </p>
          </Card>
        </div>

        {/* For Patients */}
        <div className="mt-20 bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl p-8 md:p-12 border border-pink-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                👩‍🤰 For Pregnant Mothers
              </h2>
              <ul className="space-y-4">
                {[
                  "Find your profile using Aadhar or phone number",
                  "View pregnancy timeline and gestational age",
                  "Check next checkup dates and vital signs",
                  "Read pregnancy tips for each trimester",
                  "Get SMS reminders for checkups",
                  "View delivery records after birth",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="text-pink-600 font-bold text-lg">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="bg-linear-to-br from-pink-100 to-red-100 rounded-lg p-6 text-center">
                <p className="text-4xl mb-4">�</p>
                <p className="text-sm text-gray-700 font-semibold">
                  Use Phone Number or Aadhar
                </p>
                <p className="text-xs text-gray-600 mt-2">
                  Demo: 9876543210 or 1234-5678-9012
                </p>
                <Button
                  size="lg"
                  className="mt-6 w-full"
                  onClick={() => navigate("/patient-lookup")}
                >
                  Find Profile
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* For Health Workers */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 border border-blue-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="bg-linear-to-br from-blue-100 to-indigo-100 rounded-lg p-6 text-center">
                <p className="text-4xl mb-4">👨‍⚕️</p>
                <p className="text-sm text-gray-700 font-semibold">
                  Health Worker Login
                </p>
                <p className="text-xs text-gray-600 mt-2">
                  Demo: rajesh@health.com / demo123
                </p>
                <Button
                  size="lg"
                  className="mt-6 w-full"
                  onClick={() => navigate("/health-worker/login")}
                >
                  Sign In
                </Button>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                👨‍⚕️ For Health Workers
              </h2>
              <ul className="space-y-4">
                {[
                  "Register new mothers with Aadhar and phone",
                  "Auto-generate pregnancy checkup schedules",
                  "Record vitals: BP, hemoglobin, weight, symptoms",
                  "Get risk alerts for high-risk pregnancies",
                  "Record deliveries and auto-create baby profiles",
                  "Track and update baby vaccinations",
                  "Send SMS reminders to mothers and parents",
                  "View overdue checkups and vaccinations",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-gray-700"
                  >
                    <span className="text-blue-600 font-bold text-lg">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="mt-20 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            🎯 Key System Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card variant="default">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="font-semibold mb-2">SMS Notifications</h3>
              <p className="text-sm text-gray-600">
                Automatic reminders sent to mothers and parents for upcoming
                appointments and vaccinations
              </p>
            </Card>
            <Card variant="default">
              <div className="text-5xl mb-4">🧮</div>
              <h3 className="font-semibold mb-2">Auto Calculations</h3>
              <p className="text-sm text-gray-600">
                Automatically calculate pregnancy timeline, checkup schedules,
                and vaccination dates
              </p>
            </Card>
            <Card variant="default">
              <div className="text-5xl mb-4">⚠️</div>
              <h3 className="font-semibold mb-2">Risk Alerts</h3>
              <p className="text-sm text-gray-600">
                Identify high-risk pregnancies based on vital signs and medical
                history
              </p>
            </Card>
            <Card variant="default">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="font-semibold mb-2">Health Tracking</h3>
              <p className="text-sm text-gray-600">
                Complete health records for mothers and babies with detailed
                history and milestones
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-3xl">👶</span>
            <p className="text-2xl font-bold">BirthBridge</p>
          </div>
          <p className="text-gray-400 mb-2">
            Maternal & Newborn Health Coordination System
          </p>
          <p className="text-gray-500 text-sm">
            &copy; 2024 BirthBridge. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm mt-4 max-w-2xl mx-auto">
            Empowering healthcare workers and mothers with technology to ensure
            safe pregnancies and healthy newborns.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
