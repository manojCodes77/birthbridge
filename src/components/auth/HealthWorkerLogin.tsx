import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Card from "../ui/Card";
import Alert from "../ui/Alert";

const HealthWorkerLogin: React.FC = () => {
  const [email, setEmail] = useState("rajesh@health.com");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Simulate health worker login
      await login(email, password, "health_worker");
      navigate("/health-worker/dashboard");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Invalid credentials. Try demo123");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-8">
      <Card className="w-full max-w-md" variant="default">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">👨‍⚕️</div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Health Worker
          </h1>
          <p className="text-gray-600">Maternal Health Management System</p>
        </div>

        {error && (
          <Alert
            type="error"
            title="Login Failed"
            message={error}
            dismissible={false}
          />
        )}

        <form onSubmit={handleSubmit} className="mt-6">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@health.com"
            icon="✉️"
            required
          />

          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            icon="🔐"
            required
          />

          <Button
            type="submit"
            fullWidth
            size="lg"
            disabled={loading}
            className="mt-6"
          >
            {loading ? "⏳ Signing in..." : "🚀 Sign In"}
          </Button>

          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-gray-700">
            <strong>Demo Credentials:</strong>
            <div>Email: rajesh@health.com</div>
            <div>Password: demo123</div>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <p className="text-gray-600">
            Patient?{" "}
            <button
              onClick={() => navigate("/patient-lookup")}
              className="text-blue-600 font-semibold hover:text-blue-700 underline"
            >
              Find Your Profile
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default HealthWorkerLogin;
