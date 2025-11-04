// USER ROLES
export type UserRole = "health_worker" | "patient_mother" | "patient_lookup";

// MOTHER DATA
export interface Mother {
  id: string;
  aadharNumber: string;
  phone: string;
  name: string;
  age: number;
  village: string;
  lmpDate: string;
  pregnancyStatus: "ongoing" | "delivered";
  nextCheckupDate?: string;
  lastBP?: { systolic: number; diastolic: number };
  hemoglobin?: number;
  weight?: number;
  symptoms?: string[];
  prescriptions: Prescription[];
  emergencyNotifications: EmergencyAlert[];
  deliveryRecord?: DeliveryRecord;
  createdAt: string;
  updatedAt: string;
}

// BABY DATA
export interface Baby {
  id: string;
  motherId: string;
  name: string;
  birthDate: string;
  birthWeight: number;
  gender: "male" | "female";
  condition: string;
  vaccinations: Vaccination[];
  createdAt: string;
}

// VACCINATION SCHEDULE
export interface Vaccination {
  id: string;
  name:
    | "BCG"
    | "OPV"
    | "Hepatitis B"
    | "DPT"
    | "Measles/Rubella"
    | "Rotavirus"
    | "Pneumococcal";
  dueDate: string;
  completedDate?: string;
  status: "due" | "done" | "overdue";
  location?: string;
  notes?: string;
}

// VISIT RECORD
export interface Visit {
  id: string;
  motherId: string;
  date: string;
  bp?: { systolic: number; diastolic: number };
  hemoglobin?: number;
  weight?: number;
  symptoms: string[];
  doctorNotes: string;
  riskAlerts: string[];
  recordedBy: string;
}

// DELIVERY RECORD
export interface DeliveryRecord {
  id: string;
  motherId: string;
  date: string;
  location: string;
  type: "vaginal" | "caesarean";
  complications?: string;
  outcome: string;
  babyId?: string;
}

// PRESCRIPTION
export interface Prescription {
  id: string;
  motherId: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  reason: string;
  startDate: string;
  endDate?: string;
}

// EMERGENCY ALERT
export interface EmergencyAlert {
  id: string;
  motherId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

// HEALTH WORKER
export interface HealthWorker {
  id: string;
  name: string;
  email: string;
  phone: string;
  village: string;
  password: string;
  role: "health_worker";
}

// USER SESSION
export interface UserSession {
  userId: string;
  role: UserRole;
  name: string;
  token?: string;
}

// LEGACY TYPES
export interface User {
  id: string;
  email: string;
  role: "patient" | "hospital_executive";
  name: string;
}

export interface Patient extends User {
  role: "patient";
  age: number;
  bloodGroup: string;
  pregnancyWeek: number;
  dueDate: string;
  medicalHistory: string;
  allergies: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  specializations: string[];
  distance?: number;
  rating: number;
}

export interface Notification {
  id: string;
  babyId: string;
  type: "checkup" | "vaccination" | "general";
  title: string;
  message: string;
  scheduledDate: string;
  isRead: boolean;
  createdAt: string;
}

export interface VaccinationSchedule {
  id: string;
  babyId: string;
  vaccineName: string;
  scheduledDate: string;
  status: "pending" | "completed" | "missed";
  location?: string;
  notes?: string;
}
