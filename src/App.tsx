import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import HealthWorkerLogin from "./components/auth/HealthWorkerLogin";
import PatientDashboard from "./components/patient/PatientDashboard";
import HospitalDashboard from "./components/hospital/HospitalDashboard";
import HealthWorkerDashboard from "./components/hospital/HealthWorkerDashboard";
import RegisterMother from "./components/hospital/RegisterMother";
import PatientLookup from "./components/patient/PatientLookup";
import MotherDashboard from "./components/patient/MotherDashboard";
import BabyDashboard from "./components/patient/BabyDashboard";
import "./App.css";

const App = () => {
  return (
    <DataProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/health-worker/login"
              element={<HealthWorkerLogin />}
            />
            <Route path="/patient-lookup" element={<PatientLookup />} />

            <Route
              path="/patient/mother/:motherId"
              element={<MotherDashboard />}
            />
            <Route path="/patient/baby/:babyId" element={<BabyDashboard />} />

            <Route
              path="/patient/dashboard"
              element={
                <ProtectedRoute requiredRole="patient">
                  <PatientDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/health-worker/dashboard"
              element={<HealthWorkerDashboard />}
            />

            <Route
              path="/health-worker/register-mother"
              element={<RegisterMother />}
            />

            <Route
              path="/hospital/dashboard"
              element={
                <ProtectedRoute requiredRole="hospital_executive">
                  <HospitalDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </DataProvider>
  );
};

export default App;
