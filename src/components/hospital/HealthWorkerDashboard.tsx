import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import Card from "../ui/Card";
import { formatDate, daysUntilDate, isOverdue } from "../../utils/health";

const HealthWorkerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { mothers, babies } = useData();
  const [activeTab, setActiveTab] = useState<
    "overview" | "mothers" | "babies" | "overdue"
  >("overview");

  const overdueMothers = mothers.filter(
    (m) => m.nextCheckupDate && isOverdue(m.nextCheckupDate)
  );
  const overdueVaccines = babies.flatMap((b) =>
    b.vaccinations.filter((v) => v.status === "overdue")
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">👨‍⚕️ Health Worker Dashboard</h1>
            <p className="text-blue-100 mt-1">
              Maternal & Newborn Health Management
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              logout();
              navigate("/health-worker/login");
            }}
          >
            🚪 Logout
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card variant="highlight" icon="👩">
            <p className="text-gray-600 text-sm">Total Mothers</p>
            <p className="text-4xl font-bold text-blue-600">{mothers.length}</p>
          </Card>
          <Card variant="success" icon="👶">
            <p className="text-gray-600 text-sm">Total Babies</p>
            <p className="text-4xl font-bold text-green-600">{babies.length}</p>
          </Card>
          <Card variant="warning" icon="⏰">
            <p className="text-gray-600 text-sm">Checkups Overdue</p>
            <p className="text-4xl font-bold text-amber-600">
              {overdueMothers.length}
            </p>
          </Card>
          <Card variant="danger" icon="💉">
            <p className="text-gray-600 text-sm">Vaccines Overdue</p>
            <p className="text-4xl font-bold text-red-600">
              {overdueVaccines.length}
            </p>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Button
            size="lg"
            onClick={() => navigate("/health-worker/register-mother")}
            icon="➕"
          >
            Register Mother
          </Button>
          <Button
            size="lg"
            onClick={() => navigate("/health-worker/record-visit")}
            icon="📝"
            variant="success"
          >
            Record Visit
          </Button>
          <Button
            size="lg"
            onClick={() => navigate("/health-worker/record-delivery")}
            icon="👶"
            variant="secondary"
          >
            Record Delivery
          </Button>
          <Button
            size="lg"
            onClick={() => navigate("/health-worker/update-vaccine")}
            icon="💉"
          >
            Update Vaccine
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-300">
          {(["overview", "mothers", "babies", "overdue"] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
                  activeTab === tab
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab === "overview"
                  ? "📊 Overview"
                  : tab === "mothers"
                  ? "👩 Mothers"
                  : tab === "babies"
                  ? "👶 Babies"
                  : "⚠️ Overdue"}
              </button>
            )
          )}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Instructions */}
            <Card title="📋 Quick Start Guide" variant="highlight">
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <span className="text-2xl">1️⃣</span>
                  <div>
                    <p className="font-semibold">Register New Mothers</p>
                    <p className="text-gray-600">
                      Use Aadhar, phone, and LMP date to create profiles and
                      auto-generate checkup dates
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-2xl">2️⃣</span>
                  <div>
                    <p className="font-semibold">Record Vital Signs</p>
                    <p className="text-gray-600">
                      Document BP, hemoglobin, weight, and symptoms. System will
                      flag high-risk cases
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-2xl">3️⃣</span>
                  <div>
                    <p className="font-semibold">Record Deliveries</p>
                    <p className="text-gray-600">
                      Auto-creates newborn profile and vaccination schedule when
                      delivery is logged
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-2xl">4️⃣</span>
                  <div>
                    <p className="font-semibold">Track Vaccinations</p>
                    <p className="text-gray-600">
                      Mark vaccines as complete and send SMS reminders to
                      parents
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* System Info */}
            <Card title="ℹ️ System Information" variant="success">
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="font-semibold text-gray-900">
                    Automated Features:
                  </p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>✓ Auto-calculate pregnancy timeline from LMP</li>
                    <li>
                      ✓ Generate checkup schedules (monthly/bi-weekly/weekly)
                    </li>
                    <li>✓ Risk assessment from vitals (BP, HB, symptoms)</li>
                    <li>✓ Auto-create baby profile on delivery</li>
                    <li>✓ Auto-generate vaccination schedule (14 vaccines)</li>
                  </ul>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="font-semibold text-gray-900">
                    SMS Notifications:
                  </p>
                  <p className="text-gray-700">
                    System will send automatic reminders to mothers and parents
                    for upcoming checkups and vaccinations
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Mothers Tab */}
        {activeTab === "mothers" && (
          <Card title="👩 Registered Mothers">
            {mothers.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No mothers registered yet
              </p>
            ) : (
              <div className="space-y-3">
                {mothers.map((mother) => (
                  <div
                    key={mother.id}
                    className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {mother.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {mother.age}y • {mother.village} • 📱 {mother.phone}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Pregnancy:{" "}
                          {mother.pregnancyStatus === "ongoing"
                            ? "🤰 Ongoing"
                            : "✓ Delivered"}{" "}
                          | Next checkup:{" "}
                          {mother.nextCheckupDate
                            ? formatDate(mother.nextCheckupDate)
                            : "N/A"}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => navigate(`/patient/mother/${mother.id}`)}
                      >
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Babies Tab */}
        {activeTab === "babies" && (
          <Card title="👶 Registered Babies">
            {babies.length === 0 ? (
              <p className="text-gray-600 text-center py-8">
                No babies registered yet
              </p>
            ) : (
              <div className="space-y-3">
                {babies.map((baby) => (
                  <div
                    key={baby.id}
                    className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {baby.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          DOB: {formatDate(baby.birthDate)} •{" "}
                          {baby.gender.charAt(0).toUpperCase() +
                            baby.gender.slice(1)}{" "}
                          • {baby.birthWeight}kg
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Vaccinations:{" "}
                          {
                            baby.vaccinations.filter((v) => v.status === "done")
                              .length
                          }
                          /{baby.vaccinations.length} completed
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => navigate(`/patient/baby/${baby.id}`)}
                      >
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Overdue Tab */}
        {activeTab === "overdue" && (
          <div className="space-y-6">
            <Card title="⏰ Mothers Overdue for Checkups" variant="warning">
              {overdueMothers.length === 0 ? (
                <p className="text-gray-600 text-center py-8">
                  All mothers are up to date!
                </p>
              ) : (
                <div className="space-y-3">
                  {overdueMothers.map((mother) => (
                    <div
                      key={mother.id}
                      className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {mother.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {mother.age}y • {mother.village}
                          </p>
                          <p className="text-xs text-red-600 font-semibold mt-1">
                            Overdue by{" "}
                            {Math.abs(
                              daysUntilDate(mother.nextCheckupDate || "")
                            )}{" "}
                            days
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="secondary">
                            📱 SMS
                          </Button>
                          <Button
                            size="sm"
                            onClick={() =>
                              navigate(`/patient/mother/${mother.id}`)
                            }
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card title="💉 Babies Overdue for Vaccinations" variant="danger">
              {overdueVaccines.length === 0 ? (
                <p className="text-gray-600 text-center py-8">
                  All babies are up to date with vaccinations!
                </p>
              ) : (
                <div className="space-y-3">
                  {overdueVaccines.map((vac) => {
                    const baby_info = babies.find((b) =>
                      b.vaccinations.some((v) => v.id === vac.id)
                    );
                    return (
                      <div
                        key={vac.id}
                        className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-gray-900">
                              {vac.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              Baby: {baby_info?.name}
                            </p>
                            <p className="text-xs text-red-600 font-semibold mt-1">
                              Overdue by {Math.abs(daysUntilDate(vac.dueDate))}{" "}
                              days
                            </p>
                          </div>
                          <Button size="sm" variant="danger">
                            🚨 Priority
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthWorkerDashboard;
