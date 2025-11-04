import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../ui/Card';
import Button from '../ui/Button';
import type { Hospital } from '../../types';

const PatientDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  useEffect(() => {
    // Mock hospital data - replace with API call
    const mockHospitals: Hospital[] = [
      {
        id: '1',
        name: 'Apollo Hospital',
        address: '123 Health Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        phone: '+91 22 1234 5678',
        email: 'info@apollo.com',
        specializations: ['Obstetrics', 'Gynecology', 'Pediatrics'],
        distance: 2.5,
        rating: 4.8,
      },
      {
        id: '2',
        name: 'Fortis Healthcare',
        address: '456 Medical Avenue',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400002',
        phone: '+91 22 2345 6789',
        email: 'info@fortis.com',
        specializations: ['Maternity', 'Neonatal Care', 'Emergency'],
        distance: 3.8,
        rating: 4.6,
      },
      {
        id: '3',
        name: 'Lilavati Hospital',
        address: '789 Care Boulevard',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400003',
        phone: '+91 22 3456 7890',
        email: 'info@lilavati.com',
        specializations: ['Obstetrics', 'Pediatrics', 'NICU'],
        distance: 5.2,
        rating: 4.9,
      },
    ];
    setHospitals(mockHospitals);
  }, []);

  const handleRegister = (hospital: Hospital) => {
    // TODO: Implement registration logic
    alert(`Registration request sent to ${hospital.name}. They will contact you shortly.`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.name}</p>
          </div>
          <Button onClick={logout} variant="secondary">
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Overview */}
        <Card title="Your Profile" className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-medium">{user?.name}</p>
            </div>
          </div>
          <Button className="mt-4" size="sm">
            Edit Profile
          </Button>
        </Card>

        {/* Recommended Hospitals */}
        <Card title="Recommended Hospitals Near You" className="mb-8">
          <p className="text-gray-600 mb-4">
            Based on your location and requirements, here are the best hospitals for your care:
          </p>

          <div className="space-y-4">
            {hospitals.map((hospital) => (
              <div
                key={hospital.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{hospital.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {hospital.address}, {hospital.city}, {hospital.state} - {hospital.pincode}
                    </p>
                    <div className="flex items-center mt-2">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1 text-sm font-medium">{hospital.rating}</span>
                      <span className="mx-2 text-gray-300">|</span>
                      <span className="text-sm text-gray-600">{hospital.distance} km away</span>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm text-gray-600">Specializations:</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {hospital.specializations.map((spec, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      <p>📞 {hospital.phone}</p>
                      <p>✉️ {hospital.email}</p>
                    </div>
                  </div>
                  <div className="ml-4 flex flex-col gap-2">
                    <Button onClick={() => handleRegister(hospital)} size="sm">
                      Register for Checkup
                    </Button>
                    <Button variant="secondary" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Appointments */}
        <Card title="Upcoming Appointments" className="mb-8">
          <div className="text-center py-8 text-gray-500">
            <p>No upcoming appointments scheduled.</p>
            <p className="text-sm mt-2">Register at a hospital to schedule your first checkup.</p>
          </div>
        </Card>

        {/* Health Tips */}
        <Card title="Health Tips for Pregnant Women">
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Take prenatal vitamins daily as prescribed by your doctor</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Stay hydrated - drink at least 8-10 glasses of water daily</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Get regular exercise with your doctor's approval</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Attend all scheduled prenatal checkups</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Maintain a healthy, balanced diet rich in nutrients</span>
            </li>
          </ul>
        </Card>
      </main>
    </div>
  );
};

export default PatientDashboard;
