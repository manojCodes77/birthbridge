import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Card from "../ui/Card";
import Alert from "../ui/Alert";

const PatientLookup: React.FC = () => {
  const [searchType, setSearchType] = useState<"aadhar" | "phone">("phone");
  const [searchValue, setSearchValue] = useState("9876543210");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { mothers, babies } = useData();
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let found: (typeof mothers)[0] | undefined;

      if (searchType === "aadhar") {
        found = mothers.find((m) => m.aadharNumber === searchValue);
      } else {
        found = mothers.find((m) => m.phone === searchValue);
      }

      if (found) {
        const babyList = babies.filter((b) => b.motherId === found.id);
        if (babyList.length > 0) {
          navigate(`/patient/baby/${babyList[0].id}`);
        } else {
          navigate(`/patient/mother/${found.id}`);
        }
      } else {
        setError(
          `No profile found with this ${
            searchType === "aadhar" ? "Aadhar number" : "phone number"
          }`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-pink-50 to-red-50 px-4 py-8">
      <Card className="w-full max-w-md" variant="default">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">👩‍🤰</div>
          <h1 className="text-3xl font-bold bg-linear-to-r from-pink-600 to-red-600 bg-clip-text text-transparent mb-2">
            Patient Profile
          </h1>
          <p className="text-gray-600">
            Find your maternal or newborn health profile
          </p>
        </div>

        {error && (
          <Alert
            type="error"
            title="Profile Not Found"
            message={error}
            dismissible
            onClose={() => setError("")}
          />
        )}

        <form onSubmit={handleSearch} className="mt-6">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Search By
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["phone", "aadhar"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSearchType(type)}
                  className={`py-2 px-4 rounded-lg font-semibold transition-all ${
                    searchType === type
                      ? "bg-linear-to-r from-pink-600 to-red-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {type === "phone" ? "📱 Phone" : "🆔 Aadhar"}
                </button>
              ))}
            </div>
          </div>

          <Input
            label={searchType === "aadhar" ? "Aadhar Number" : "Phone Number"}
            type={searchType === "phone" ? "tel" : "text"}
            value={searchValue}
            onChange={(e) => setSearchValue(e.currentTarget.value)}
            placeholder={
              searchType === "aadhar" ? "1234-5678-9012" : "9876543210"
            }
            icon="📱"
            required
          />

          <Button
            type="submit"
            fullWidth
            size="lg"
            disabled={loading}
            className="mt-6"
          >
            {loading ? "⏳ Searching..." : "🔍 Find Profile"}
          </Button>

          <div className="mt-4 p-3 bg-pink-50 border border-pink-200 rounded-lg text-sm text-gray-700">
            <strong>Demo Numbers:</strong>
            <div>Phone: 9876543210</div>
            <div>Aadhar: 1234-5678-9012</div>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-gray-600">
            Health Worker?{" "}
            <button
              onClick={() => navigate("/health-worker/login")}
              className="text-pink-600 font-semibold hover:text-pink-700 underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default PatientLookup;
