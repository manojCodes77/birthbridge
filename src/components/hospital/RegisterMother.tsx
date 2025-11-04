import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Card from "../ui/Card";
import Modal from "../ui/Modal";
import { calculateExpectedDueDate } from "../../utils/health";
import type { Mother } from "../../types";

const RegisterMother: React.FC = () => {
  const navigate = useNavigate();
  const { addMother } = useData();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [newMotherId, setNewMotherId] = useState("");

  const [formData, setFormData] = useState({
    aadharNumber: "",
    phone: "",
    name: "",
    age: "",
    village: "",
    lmpDate: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.aadharNumber)
      newErrors.aadharNumber = "Aadhar number is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.age) newErrors.age = "Age is required";
    if (!formData.village) newErrors.village = "Village is required";
    if (!formData.lmpDate) newErrors.lmpDate = "LMP date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.currentTarget.name]: e.currentTarget.value,
    });
    // Clear error for this field
    setErrors({ ...errors, [e.currentTarget.name]: "" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const motherId = `M${Date.now()}`;
      calculateExpectedDueDate(formData.lmpDate); // This would be used for reference

      const newMother: Mother = {
        id: motherId,
        aadharNumber: formData.aadharNumber,
        phone: formData.phone,
        name: formData.name,
        age: parseInt(formData.age),
        village: formData.village,
        lmpDate: formData.lmpDate,
        pregnancyStatus: "ongoing",
        nextCheckupDate: new Date(formData.lmpDate).toISOString().split("T")[0], // First checkup on LMP date
        lastBP: undefined,
        hemoglobin: undefined,
        weight: undefined,
        symptoms: [],
        prescriptions: [],
        emergencyNotifications: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addMother(newMother);
      setNewMotherId(motherId);
      setShowSuccess(true);

      setTimeout(() => {
        navigate("/health-worker/dashboard");
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="secondary"
          onClick={() => navigate("/health-worker/dashboard")}
          className="mb-6"
        >
          ← Back to Dashboard
        </Button>

        <Card
          title="📝 Register New Mother"
          variant="highlight"
          className="mb-6"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Mother's full name"
                icon="👩"
                required
              />
              <Input
                label="Age"
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                error={errors.age}
                placeholder="Age in years"
                icon="🎂"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Aadhar Number"
                type="text"
                name="aadharNumber"
                value={formData.aadharNumber}
                onChange={handleChange}
                error={errors.aadharNumber}
                placeholder="1234-5678-9012"
                icon="🆔"
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="98765 43210"
                icon="📱"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Village"
                type="text"
                name="village"
                value={formData.village}
                onChange={handleChange}
                error={errors.village}
                placeholder="Village name"
                icon="🏘️"
                required
              />
              <Input
                label="Last Menstrual Period (LMP)"
                type="date"
                name="lmpDate"
                value={formData.lmpDate}
                onChange={handleChange}
                error={errors.lmpDate}
                required
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 text-sm text-gray-700">
              <p className="font-semibold mb-2">What happens next?</p>
              <ul className="space-y-1">
                <li>
                  ✓ Pregnancy timeline will be auto-calculated from LMP date
                </li>
                <li>✓ Expected due date: ~280 days from LMP</li>
                <li>✓ Checkup schedule will be generated automatically</li>
                <li>✓ Mother can view profile using phone or Aadhar</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button type="submit" fullWidth size="lg" disabled={loading}>
                {loading ? "⏳ Registering..." : "✅ Register Mother"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                fullWidth
                size="lg"
                onClick={() => navigate("/health-worker/dashboard")}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="✅ Mother Registered Successfully"
        size="md"
      >
        <div className="space-y-4 text-center">
          <div className="text-6xl">🎉</div>
          <div>
            <p className="text-gray-700 mb-2">New mother profile created!</p>
            <p className="text-sm text-gray-600">
              Mother ID:{" "}
              <span className="font-mono font-semibold">{newMotherId}</span>
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-sm text-gray-700">
            <p className="font-semibold mb-2">Mother can now access:</p>
            <ul className="space-y-1 text-left">
              <li>✓ Pregnancy dashboard</li>
              <li>✓ Vital signs tracking</li>
              <li>✓ Pregnancy tips by trimester</li>
              <li>✓ Checkup reminders</li>
            </ul>
          </div>
          <Button
            onClick={() => navigate("/health-worker/dashboard")}
            fullWidth
          >
            Return to Dashboard
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default RegisterMother;
