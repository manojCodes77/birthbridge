import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type {
  Mother,
  Baby,
  HealthWorker,
  Visit,
  Prescription,
  EmergencyAlert,
} from "../types";

interface DataContextType {
  // Mothers
  mothers: Mother[];
  addMother: (mother: Mother) => void;
  updateMother: (id: string, updates: Partial<Mother>) => void;
  getMother: (id: string) => Mother | undefined;
  getMothersInVillage: (village: string) => Mother[];

  // Babies
  babies: Baby[];
  addBaby: (baby: Baby) => void;
  updateBaby: (id: string, updates: Partial<Baby>) => void;
  getBaby: (id: string) => Baby | undefined;
  getBabiesByMother: (motherId: string) => Baby[];

  // Visits
  visits: Visit[];
  addVisit: (visit: Visit) => void;
  getVisitsByMother: (motherId: string) => Visit[];

  // Health Workers
  healthWorkers: HealthWorker[];
  addHealthWorker: (worker: HealthWorker) => void;

  // Prescriptions
  prescriptions: Prescription[];
  addPrescription: (prescription: Prescription) => void;

  // Alerts
  emergencyAlerts: EmergencyAlert[];
  addEmergencyAlert: (alert: EmergencyAlert) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [mothers, setMothers] = useState<Mother[]>([
    {
      id: "M001",
      aadharNumber: "1234-5678-9012",
      phone: "9876543210",
      name: "Priya Sharma",
      age: 28,
      village: "Alipur",
      lmpDate: "2024-06-15",
      pregnancyStatus: "ongoing",
      nextCheckupDate: "2024-11-15",
      lastBP: { systolic: 118, diastolic: 75 },
      hemoglobin: 11.2,
      weight: 68,
      symptoms: [],
      prescriptions: [],
      emergencyNotifications: [],
      createdAt: "2024-06-15",
      updatedAt: "2024-11-04",
    },
  ]);

  const [babies, setBabies] = useState<Baby[]>([
    {
      id: "B001",
      motherId: "M001",
      name: "Arjun Kumar",
      birthDate: "2024-09-15",
      birthWeight: 3.2,
      gender: "male",
      condition: "Healthy",
      vaccinations: [
        {
          id: "V001",
          name: "BCG",
          dueDate: "2024-09-15",
          completedDate: "2024-09-15",
          status: "done",
        },
        {
          id: "V002",
          name: "Hepatitis B",
          dueDate: "2024-09-15",
          completedDate: "2024-09-16",
          status: "done",
        },
        {
          id: "V003",
          name: "OPV",
          dueDate: "2024-10-15",
          status: "due",
        },
        {
          id: "V004",
          name: "DPT",
          dueDate: "2024-11-15",
          status: "overdue",
        },
      ],
      createdAt: "2024-09-15",
    },
  ]);

  const [visits, setVisits] = useState<Visit[]>([]);
  const [healthWorkers, setHealthWorkers] = useState<HealthWorker[]>([
    {
      id: "HW001",
      name: "Dr. Rajesh Kumar",
      email: "rajesh@health.com",
      phone: "9123456789",
      village: "Alipur",
      password: "demo123",
      role: "health_worker",
    },
  ]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [emergencyAlerts, setEmergencyAlerts] = useState<EmergencyAlert[]>([]);

  const value: DataContextType = {
    mothers,
    addMother: (mother) => setMothers([...mothers, mother]),
    updateMother: (id, updates) =>
      setMothers(mothers.map((m) => (m.id === id ? { ...m, ...updates } : m))),
    getMother: (id) => mothers.find((m) => m.id === id),
    getMothersInVillage: (village) =>
      mothers.filter((m) => m.village === village),

    babies,
    addBaby: (baby) => setBabies([...babies, baby]),
    updateBaby: (id, updates) =>
      setBabies(babies.map((b) => (b.id === id ? { ...b, ...updates } : b))),
    getBaby: (id) => babies.find((b) => b.id === id),
    getBabiesByMother: (motherId) =>
      babies.filter((b) => b.motherId === motherId),

    visits,
    addVisit: (visit) => setVisits([...visits, visit]),
    getVisitsByMother: (motherId) =>
      visits.filter((v) => v.motherId === motherId),

    healthWorkers,
    addHealthWorker: (worker) => setHealthWorkers([...healthWorkers, worker]),

    prescriptions,
    addPrescription: (prescription) =>
      setPrescriptions([...prescriptions, prescription]),

    emergencyAlerts,
    addEmergencyAlert: (alert) =>
      setEmergencyAlerts([...emergencyAlerts, alert]),
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
