import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import type { Baby } from '../../types';

const HospitalDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [babies, setBabies] = useState<Baby[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    motherId: '',
    motherName: '',
    fatherName: '',
    dateOfBirth: '',
    timeOfBirth: '',
    weight: '',
    height: '',
    bloodGroup: '',
    gender: 'male' as 'male' | 'female' | 'other',
    complications: '',
  });

  useEffect(() => {
    // Mock baby data - replace with API call
    const mockBabies: Baby[] = [
      {
        id: '1',
        name: 'Baby Kumar',
        motherId: 'P001',
        motherName: 'Priya Kumar',
        fatherName: 'Raj Kumar',
        dateOfBirth: '2024-11-01',
        timeOfBirth: '10:30 AM',
        weight: 3.2,
        height: 50,
        bloodGroup: 'O+',
        gender: 'male',
        hospitalId: 'H001',
        hospitalName: 'Apollo Hospital',
        complications: 'None',
        nextCheckupDate: '2024-11-15',
      },
      {
        id: '2',
        name: 'Baby Sharma',
        motherId: 'P002',
        motherName: 'Anjali Sharma',
        fatherName: 'Vikram Sharma',
        dateOfBirth: '2024-10-28',
        timeOfBirth: '02:15 PM',
        weight: 2.9,
        height: 48,
        bloodGroup: 'A+',
        gender: 'female',
        hospitalId: 'H001',
        hospitalName: 'Apollo Hospital',
        complications: 'Mild jaundice (under observation)',
        nextCheckupDate: '2024-11-12',
      },
    ];
    setBabies(mockBabies);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBaby: Baby = {
      id: `B${Date.now()}`,
      name: formData.name,
      motherId: formData.motherId,
      motherName: formData.motherName,
      fatherName: formData.fatherName,
      dateOfBirth: formData.dateOfBirth,
      timeOfBirth: formData.timeOfBirth,
      weight: parseFloat(formData.weight),
      height: parseFloat(formData.height),
      bloodGroup: formData.bloodGroup,
      gender: formData.gender,
      hospitalId: 'H001',
      hospitalName: 'Apollo Hospital',
      complications: formData.complications || 'None',
    };

    setBabies([...babies, newBaby]);
    setShowCreateForm(false);
    
    // Reset form
    setFormData({
      name: '',
      motherId: '',
      motherName: '',
      fatherName: '',
      dateOfBirth: '',
      timeOfBirth: '',
      weight: '',
      height: '',
      bloodGroup: '',
      gender: 'male',
      complications: '',
    });

    alert('Baby record created successfully! Notifications will be sent to the mother.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hospital Executive Dashboard</h1>
            <p className="text-gray-600">Welcome, {user?.name}</p>
          </div>
          <Button onClick={logout} variant="secondary">
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-blue-50 border-blue-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{babies.length}</p>
              <p className="text-gray-600 mt-2">Total Babies Registered</p>
            </div>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {babies.filter(b => b.complications === 'None').length}
              </p>
              <p className="text-gray-600 mt-2">Healthy Babies</p>
            </div>
          </Card>
          <Card className="bg-yellow-50 border-yellow-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-600">
                {babies.filter(b => b.nextCheckupDate).length}
              </p>
              <p className="text-gray-600 mt-2">Upcoming Checkups</p>
            </div>
          </Card>
        </div>

        {/* Create Baby Button */}
        <div className="mb-6">
          <Button onClick={() => setShowCreateForm(!showCreateForm)} variant="success">
            {showCreateForm ? 'Cancel' : '+ Register New Baby'}
          </Button>
        </div>

        {/* Create Baby Form */}
        {showCreateForm && (
          <Card title="Register New Baby" className="mb-8">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Baby Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Baby's name"
                  required
                />

                <Input
                  label="Mother ID"
                  type="text"
                  name="motherId"
                  value={formData.motherId}
                  onChange={handleChange}
                  placeholder="P001"
                  required
                />

                <Input
                  label="Mother Name"
                  type="text"
                  name="motherName"
                  value={formData.motherName}
                  onChange={handleChange}
                  placeholder="Mother's full name"
                  required
                />

                <Input
                  label="Father Name"
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  placeholder="Father's full name"
                  required
                />

                <Input
                  label="Date of Birth"
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Time of Birth"
                  type="time"
                  name="timeOfBirth"
                  value={formData.timeOfBirth}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Weight (kg)"
                  type="number"
                  step="0.1"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="3.2"
                  required
                />

                <Input
                  label="Height (cm)"
                  type="number"
                  step="0.1"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  placeholder="50"
                  required
                />

                <Input
                  label="Blood Group"
                  type="text"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  placeholder="O+"
                  required
                />

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complications (if any)
                </label>
                <textarea
                  name="complications"
                  value={formData.complications}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Any complications during birth..."
                />
              </div>

              <div className="mt-6 flex gap-4">
                <Button type="submit" variant="success">
                  Register Baby
                </Button>
                <Button type="button" variant="secondary" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Baby Records */}
        <Card title="Registered Babies">
          {babies.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No babies registered yet.</p>
              <p className="text-sm mt-2">Click "Register New Baby" to add a record.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Baby Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mother</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date of Birth</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Weight</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Blood Group</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {babies.map((baby) => (
                    <tr key={baby.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <div className="font-medium text-gray-900">{baby.name}</div>
                        <div className="text-sm text-gray-500">{baby.gender}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900">{baby.motherName}</div>
                        <div className="text-sm text-gray-500">ID: {baby.motherId}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900">{baby.dateOfBirth}</div>
                        <div className="text-sm text-gray-500">{baby.timeOfBirth}</div>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900">{baby.weight} kg</td>
                      <td className="px-4 py-4 text-sm text-gray-900">{baby.bloodGroup}</td>
                      <td className="px-4 py-4">
                        {baby.complications === 'None' ? (
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                            Healthy
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                            Needs Care
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <Button size="sm" variant="secondary">View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};

export default HospitalDashboard;
