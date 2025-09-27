export interface Patient {
  id: string;
  name?: string; // computed from firstName + lastName
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date | string;
  gender: 'male' | 'female' | 'other';
  bloodGroup?: string; // alias for bloodType
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
  };
  medicalHistory: string[];
  allergies: string[];
  medications: string[];
  bloodType: string;
  status: 'active' | 'inactive';
  lastVisit?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  date: Date;
  time: string;
  duration: number;
  type: 'consultation' | 'follow-up' | 'procedure' | 'emergency';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalPatients: number;
  activePatients: number;
  todayAppointments: number;
  upcomingAppointments: number;
  monthlyGrowth: number;
}

export interface Doctor {
  id: string;
  name?: string; // computed from firstName + lastName
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date | string;
  gender: 'male' | 'female' | 'other';
  specialty?: string; // alias for specialization
  specialization: string;
  department: string;
  experience: number; // years of experience
  rating?: number; // doctor rating
  qualifications: string[];
  licenseNumber: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  schedule: {
    workingDays: string[];
    startTime: string;
    endTime: string;
    slotDuration: number; // in minutes
  };
  status: 'active' | 'inactive' | 'on-leave';
  joinDate: Date;
  createdAt: Date;
  updatedAt: Date;
}