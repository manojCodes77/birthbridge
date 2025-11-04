export interface User {
  id: string;
  email: string;
  role: 'patient' | 'hospital_executive';
  name: string;
}

export interface Patient extends User {
  role: 'patient';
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

export interface Baby {
  id: string;
  name: string;
  motherId: string;
  motherName: string;
  fatherName: string;
  dateOfBirth: string;
  timeOfBirth: string;
  weight: number; // in kg
  height: number; // in cm
  bloodGroup: string;
  gender: 'male' | 'female' | 'other';
  hospitalId: string;
  hospitalName: string;
  complications?: string;
  nextCheckupDate?: string;
}

export interface Notification {
  id: string;
  babyId: string;
  type: 'checkup' | 'vaccination' | 'general';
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
  status: 'pending' | 'completed' | 'missed';
  location?: string;
  notes?: string;
}
