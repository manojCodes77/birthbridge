import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import Button from "../ui/Button";
import Card from "../ui/Card";
import Modal from "../ui/Modal";
import Alert from "../ui/Alert";
import { formatDate, daysUntilDate, isOverdue } from "../../utils/health";

const BabyDashboard: React.FC = () => {
  const { babyId } = useParams<{ babyId: string }>();
  const navigate = useNavigate();
  const { getBaby } = useData();
  const [showVaccineModal, setShowVaccineModal] = useState(false);
  const [selectedVaccine, setSelectedVaccine] = useState<string | null>(null);

  const baby = babyId ? getBaby(babyId) : null;

  if (!baby) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Card>
          <div className="text-center">
            <p className="text-red-600 mb-4">Baby profile not found</p>
            <Button onClick={() => navigate("/patient-lookup")}>
              Back to Search
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const babycare_tips = [
    {
      title: "Breastfeeding",
      tips: [
        "Feed every 2-3 hours",
        "Proper latch is important",
        "Ensure baby wets 6+ diapers daily",
      ],
    },
    {
      title: "Safe Sleep",
      tips: [
        "Sleep on back position",
        "Firm sleep surface",
        "Keep pillows away",
        "Room temperature 68-72°F",
      ],
    },
    {
      title: "Hygiene",
      tips: [
        "Wash hands before handling",
        "Bathe 2-3 times per week",
        "Keep umbilical cord dry",
        "Trim nails carefully",
      ],
    },
    {
      title: "Health",
      tips: [
        "Watch for signs of illness",
        "Monitor temperature",
        "Regular checkups",
        "Report unusual behavior",
      ],
    },
  ];

  const vaccineStatus = baby.vaccinations.reduce(
    (acc, v) => {
      if (v.status === "done") acc.completed++;
      else if (v.status === "overdue") acc.overdue++;
      else acc.due++;
      return acc;
    },
    { completed: 0, due: 0, overdue: 0 }
  );

  const sendSMSReminder = (vaccine: string) => {
    setShowVaccineModal(false);
    alert(
      `📱 SMS sent: "Dear parent, ${vaccine} vaccination is due. Please visit the health center."`
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            👶 {baby.name}'s Health
          </h1>
          <Button variant="outline" onClick={() => navigate("/patient-lookup")}>
            ← Back
          </Button>
        </div>

        {/* Baby Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card variant="success" icon="👶">
            <p className="text-gray-600 text-sm">Name</p>
            <p className="text-2xl font-bold text-gray-900">{baby.name}</p>
          </Card>
          <Card variant="highlight" icon="📅">
            <p className="text-gray-600 text-sm">Birth Date</p>
            <p className="text-xl font-bold text-blue-600">
              {formatDate(baby.birthDate)}
            </p>
          </Card>
          <Card variant="success" icon="⚖️">
            <p className="text-gray-600 text-sm">Birth Weight</p>
            <p className="text-2xl font-bold text-green-600">
              {baby.birthWeight} kg
            </p>
          </Card>
          <Card variant="highlight" icon="💚">
            <p className="text-gray-600 text-sm">Gender</p>
            <p className="text-2xl font-bold text-blue-600 capitalize">
              {baby.gender}
            </p>
          </Card>
        </div>

        {/* Vaccination Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card variant="success" icon="✅">
            <p className="text-gray-600 text-sm">Completed</p>
            <p className="text-4xl font-bold text-green-600">
              {vaccineStatus.completed}
            </p>
            <p className="text-xs text-gray-500 mt-1">Vaccinations done</p>
          </Card>
          <Card variant="warning" icon="⏰">
            <p className="text-gray-600 text-sm">Due Soon</p>
            <p className="text-4xl font-bold text-amber-600">
              {vaccineStatus.due}
            </p>
            <p className="text-xs text-gray-500 mt-1">Next 7 days</p>
          </Card>
          <Card variant="danger" icon="🚨">
            <p className="text-gray-600 text-sm">Overdue</p>
            <p className="text-4xl font-bold text-red-600">
              {vaccineStatus.overdue}
            </p>
            <p className="text-xs text-gray-500 mt-1">Urgent attention</p>
          </Card>
        </div>

        {/* Vaccination Schedule */}
        <Card
          title="💉 Vaccination Schedule"
          variant="default"
          className="mb-6"
        >
          <div className="space-y-3">
            {baby.vaccinations.map((vac) => {
              const daysLeft = daysUntilDate(vac.dueDate);
              const isOverdueVac = isOverdue(vac.dueDate);

              return (
                <div
                  key={vac.id}
                  className={`p-4 rounded-lg border-l-4 flex items-center justify-between ${
                    vac.status === "done"
                      ? "bg-green-50 border-green-500"
                      : isOverdueVac
                      ? "bg-red-50 border-red-500"
                      : "bg-blue-50 border-blue-500"
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{vac.name}</p>
                    <p className="text-sm text-gray-600">
                      Due: {formatDate(vac.dueDate)}
                      {vac.status === "done" &&
                        vac.completedDate &&
                        ` • Completed: ${formatDate(vac.completedDate)}`}
                      {vac.status !== "done" &&
                        ` • ${Math.abs(daysLeft)} days ${
                          isOverdueVac ? "overdue" : "remaining"
                        }`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        vac.status === "done"
                          ? "bg-green-200 text-green-800"
                          : isOverdueVac
                          ? "bg-red-200 text-red-800"
                          : "bg-blue-200 text-blue-800"
                      }`}
                    >
                      {vac.status === "done"
                        ? "✓ Done"
                        : isOverdueVac
                        ? "Overdue"
                        : "Due"}
                    </span>
                    {vac.status !== "done" && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setSelectedVaccine(vac.name);
                          setShowVaccineModal(true);
                        }}
                      >
                        📱 Remind
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Baby Care Tips */}
        <Card title="💡 Baby Care Tips" variant="highlight" className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {babycare_tips.map((section, idx) => (
              <div
                key={idx}
                className="bg-green-50 p-4 rounded-lg border border-green-200"
              >
                <h3 className="font-semibold text-green-900 mb-3">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.tips.map((tip, tidx) => (
                    <li
                      key={tidx}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <span className="text-green-600 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>

        {/* Health Monitoring */}
        <Card title="🏥 Regular Checkups" variant="success" className="mb-6">
          <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
            <p className="font-semibold text-gray-900 mb-2">
              Recommended Checkup Schedule:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  1
                </span>
                <span>
                  1st week - Weight, jaundice check, feeding assessment
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <span>2-4 weeks - Growth monitoring, vaccination review</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <span>Monthly - Development check, immunization</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  4
                </span>
                <span>Quarterly - Comprehensive health assessment</span>
              </li>
            </ul>
          </div>
        </Card>

        {/* Emergency Alert */}
        <Alert
          type="info"
          title="⚠️ When to Seek Immediate Help"
          message="Contact health center immediately if baby has: difficulty breathing, high fever, persistent crying, excessive vomiting, or unusual drowsiness."
          dismissible={false}
        />
      </div>

      {/* SMS Reminder Modal */}
      <Modal
        isOpen={showVaccineModal}
        onClose={() => setShowVaccineModal(false)}
        title="📱 Send Vaccination Reminder"
        size="md"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setShowVaccineModal(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() =>
                selectedVaccine && sendSMSReminder(selectedVaccine)
              }
            >
              Send SMS
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Vaccination:
            </label>
            <p className="text-lg text-gray-900 mt-1">{selectedVaccine}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg text-sm text-gray-700 border border-blue-200">
            <strong>Reminder Message:</strong>
            <p className="mt-2">
              "Dear parent, {selectedVaccine} vaccination is due for {baby.name}
              . Please visit the health center at your earliest convenience."
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BabyDashboard;
