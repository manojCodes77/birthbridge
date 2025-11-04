import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Alert from "../ui/Alert";
import Modal from "../ui/Modal";
import {
  calculateGestationalAge,
  formatDate,
  daysUntilDate,
} from "../../utils/health";

const MotherDashboard: React.FC = () => {
  const { motherId } = useParams<{ motherId: string }>();
  const navigate = useNavigate();
  const { getMother } = useData();
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const mother = motherId ? getMother(motherId) : null;

  if (!mother) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Card>
          <div className="text-center">
            <p className="text-red-600 mb-4">Mother profile not found</p>
            <Button onClick={() => navigate("/patient-lookup")}>
              Back to Search
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const gestationalWeeks = calculateGestationalAge(mother.lmpDate);
  const daysToCheckup = mother.nextCheckupDate
    ? daysUntilDate(mother.nextCheckupDate)
    : 0;

  const sendSMS = () => {
    setShowNotificationModal(false);
    alert(
      `📱 SMS sent to ${mother.phone}: "Your next checkup is on ${mother.nextCheckupDate}. Please visit the health center."`
    );
  };

  const pregnancyTips = {
    first: [
      "Take prenatal vitamins with folic acid daily",
      "Stay hydrated - drink at least 8 glasses of water",
      "Attend all prenatal appointments",
      "Eat healthy, balanced meals",
      "Avoid caffeine, alcohol, and smoking",
    ],
    second: [
      "Start practicing pelvic floor exercises (Kegels)",
      "Eat foods rich in calcium and iron",
      "Get adequate rest and sleep",
      "Avoid heavy lifting and strenuous work",
      "Stay active with light exercises like walking",
    ],
    third: [
      "Prepare for labor and delivery",
      "Learn about pain management options",
      "Pack hospital bag for delivery",
      "Avoid lying flat on your back",
      "Watch for warning signs: bleeding, severe pain, contractions",
    ],
  };

  const trimester =
    gestationalWeeks < 13
      ? ("first" as const)
      : gestationalWeeks < 28
      ? ("second" as const)
      : ("third" as const);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            👩‍🤰 Pregnancy Dashboard
          </h1>
          <Button variant="outline" onClick={() => navigate("/patient-lookup")}>
            ← Back
          </Button>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card variant="highlight" icon="📅">
            <p className="text-gray-600 text-sm">Gestational Age</p>
            <p className="text-3xl font-bold text-blue-600">
              {gestationalWeeks} weeks
            </p>
            <p className="text-gray-600 text-xs mt-2">
              {Math.floor(gestationalWeeks / 4)} months, {gestationalWeeks % 4}{" "}
              weeks
            </p>
          </Card>

          <Card variant="success" icon="✅">
            <p className="text-gray-600 text-sm">Next Checkup</p>
            <p className="text-2xl font-bold text-green-600">
              {daysToCheckup} days
            </p>
            <p className="text-gray-600 text-xs mt-2">
              {mother.nextCheckupDate
                ? formatDate(mother.nextCheckupDate)
                : "Not scheduled"}
            </p>
          </Card>

          <Card variant="warning" icon="⚠️">
            <p className="text-gray-600 text-sm">Status</p>
            <p className="text-2xl font-bold text-amber-600 capitalize">
              {trimester} Trimester
            </p>
            <p className="text-gray-600 text-xs mt-2">
              {trimester === "first"
                ? "0-12 weeks"
                : trimester === "second"
                ? "13-27 weeks"
                : "28+ weeks"}
            </p>
          </Card>
        </div>

        {/* Vitals */}
        <Card title="📊 Latest Vitals" variant="default" className="mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-lg border border-red-200">
              <p className="text-gray-600 text-sm">Blood Pressure</p>
              <p className="text-xl font-bold text-red-600">
                {mother.lastBP
                  ? `${mother.lastBP.systolic}/${mother.lastBP.diastolic}`
                  : "—"}
              </p>
              <p className="text-xs text-gray-500 mt-1">mmHg</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-200">
              <p className="text-gray-600 text-sm">Hemoglobin</p>
              <p className="text-xl font-bold text-amber-600">
                {mother.hemoglobin || "—"}
              </p>
              <p className="text-xs text-gray-500 mt-1">g/dL</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
              <p className="text-gray-600 text-sm">Weight</p>
              <p className="text-xl font-bold text-blue-600">
                {mother.weight || "—"}
              </p>
              <p className="text-xs text-gray-500 mt-1">kg</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
              <p className="text-gray-600 text-sm">Age</p>
              <p className="text-xl font-bold text-green-600">{mother.age}</p>
              <p className="text-xs text-gray-500 mt-1">years</p>
            </div>
          </div>
        </Card>

        {/* Prescriptions */}
        {mother.prescriptions && mother.prescriptions.length > 0 && (
          <Card
            title="💊 Active Prescriptions"
            variant="warning"
            className="mb-6"
          >
            <div className="space-y-3">
              {mother.prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="bg-amber-50 p-4 rounded-lg border-l-4 border-amber-500"
                >
                  <p className="font-semibold text-gray-900">{rx.medicine}</p>
                  <p className="text-sm text-gray-600">
                    {rx.dosage} • {rx.frequency}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Reason: {rx.reason}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Pregnancy Tips */}
        <Card title="💡 Pregnancy Tips" variant="highlight" className="mb-6">
          <div className="space-y-2">
            {pregnancyTips[trimester].map((tip, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg"
              >
                <span className="text-lg">✓</span>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Alerts & Notifications */}
        {mother.emergencyNotifications &&
          mother.emergencyNotifications.length > 0 && (
            <Card title="🚨 Notifications" variant="danger" className="mb-6">
              <div className="space-y-2">
                {mother.emergencyNotifications.map((notif) => (
                  <Alert
                    key={notif.id}
                    type="error"
                    message={notif.message}
                    dismissible={false}
                  />
                ))}
              </div>
            </Card>
          )}

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <Button
            size="lg"
            onClick={() => setShowNotificationModal(true)}
            icon="📱"
          >
            Send SMS Reminder
          </Button>
          {mother.pregnancyStatus === "delivered" && (
            <Button
              size="lg"
              variant="success"
              onClick={() => navigate(`/patient/delivery/${mother.id}`)}
              icon="👶"
            >
              View Delivery Record
            </Button>
          )}
        </div>
      </div>

      {/* SMS Notification Modal */}
      <Modal
        isOpen={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
        title="📱 Send SMS Reminder"
        size="md"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setShowNotificationModal(false)}
            >
              Cancel
            </Button>
            <Button onClick={sendSMS}>Send SMS</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">To:</label>
            <p className="text-lg text-gray-900">{mother.phone}</p>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Message:
            </label>
            <div className="mt-2 p-4 bg-blue-50 rounded-lg text-gray-700 border border-blue-200">
              "Your next checkup is on{" "}
              {mother.nextCheckupDate
                ? formatDate(mother.nextCheckupDate)
                : "TBD"}
              . Please visit the health center. Status: Healthy pregnancy!"
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MotherDashboard;
