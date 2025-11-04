import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";

const HospitalDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">🏥 Hospital Dashboard</h1>
            <p className="text-blue-100 mt-1">Welcome, {user?.name}</p>
          </div>
          <Button variant="secondary" onClick={handleLogout}>
            🚪 Logout
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <Card variant="highlight">
          <div className="text-center py-12">
            <p className="text-3xl mb-4">🏗️</p>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Hospital Executive Module
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              This module is designed for hospital executives to manage baby
              registrations, health records, and hospital-specific operations.
            </p>
            <p className="text-gray-500 text-sm">
              For Maternal & Newborn Health tracking, please use the Health
              Worker Dashboard.
            </p>
            <Button
              onClick={() => navigate("/health-worker/dashboard")}
              size="lg"
              className="mt-6"
            >
              Go to Health Worker Dashboard
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default HospitalDashboard;
