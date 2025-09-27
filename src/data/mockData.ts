import { Patient, Appointment, DashboardStats, Doctor } from '../types/patient';

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    dateOfBirth: new Date('1985-03-15'),
    gender: 'female',
    bloodGroup: 'A+',
    address: {
      street: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701'
    },
    emergencyContact: {
      name: 'John Johnson',
      phone: '(555) 123-4568',
      relationship: 'Spouse'
    },
    insurance: {
      provider: 'Blue Cross Blue Shield',
      policyNumber: 'BC123456789'
    },
    medicalHistory: ['Hypertension', 'Diabetes Type 2'],
    allergies: ['Penicillin', 'Peanuts'],
    medications: ['Metformin 500mg', 'Lisinopril 10mg'],
    bloodType: 'A+',
    status: 'active',
    lastVisit: '2024-03-15',
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Michael Chen',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@email.com',
    phone: '(555) 234-5678',
    dateOfBirth: new Date('1972-08-22'),
    gender: 'male',
    bloodGroup: 'O-',
    address: {
      street: '456 Oak Avenue',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62702'
    },
    emergencyContact: {
      name: 'Lisa Chen',
      phone: '(555) 234-5679',
      relationship: 'Wife'
    },
    insurance: {
      provider: 'Aetna',
      policyNumber: 'AET987654321'
    },
    medicalHistory: ['Asthma', 'High Cholesterol'],
    allergies: ['Shellfish'],
    medications: ['Albuterol inhaler', 'Atorvastatin 20mg'],
    bloodType: 'O-',
    status: 'active',
    lastVisit: '2024-03-10',
    createdAt: new Date('2023-02-20'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@email.com',
    phone: '(555) 345-6789',
    dateOfBirth: new Date('1990-12-08'),
    gender: 'female',
    bloodGroup: 'B+',
    address: {
      street: '789 Pine Street',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62703'
    },
    emergencyContact: {
      name: 'Maria Rodriguez',
      phone: '(555) 345-6790',
      relationship: 'Mother'
    },
    insurance: {
      provider: 'Cigna',
      policyNumber: 'CIG456789123'
    },
    medicalHistory: ['Anxiety', 'Migraines'],
    allergies: ['Latex'],
    medications: ['Sertraline 50mg', 'Sumatriptan 100mg'],
    bloodType: 'B+',
    status: 'active',
    lastVisit: '2024-02-28',
    createdAt: new Date('2023-03-10'),
    updatedAt: new Date('2024-03-05')
  },
  {
    id: '4',
    name: 'Robert Williams',
    firstName: 'Robert',
    lastName: 'Williams',
    email: 'robert.williams@email.com',
    phone: '(555) 456-7890',
    dateOfBirth: new Date('1955-06-30'),
    gender: 'male',
    bloodGroup: 'AB+',
    address: {
      street: '321 Elm Drive',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62704'
    },
    emergencyContact: {
      name: 'Dorothy Williams',
      phone: '(555) 456-7891',
      relationship: 'Wife'
    },
    insurance: {
      provider: 'Medicare',
      policyNumber: 'MED789123456'
    },
    medicalHistory: ['Heart Disease', 'Arthritis', 'Diabetes Type 1'],
    allergies: ['Aspirin'],
    medications: ['Insulin', 'Metoprolol 50mg', 'Ibuprofen 400mg'],
    bloodType: 'AB+',
    status: 'active',
    lastVisit: '2024-03-20',
    createdAt: new Date('2022-11-15'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '5',
    name: 'Jessica Davis',
    firstName: 'Jessica',
    lastName: 'Davis',
    email: 'jessica.davis@email.com',
    phone: '(555) 567-8901',
    dateOfBirth: new Date('1988-09-14'),
    gender: 'female',
    bloodGroup: 'O+',
    address: {
      street: '654 Maple Lane',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62705'
    },
    emergencyContact: {
      name: 'David Davis',
      phone: '(555) 567-8902',
      relationship: 'Husband'
    },
    insurance: {
      provider: 'United Healthcare',
      policyNumber: 'UHC321654987'
    },
    medicalHistory: ['Hypothyroidism'],
    allergies: ['None known'],
    medications: ['Levothyroxine 75mcg'],
    bloodType: 'O+',
    status: 'active',
    lastVisit: '2024-03-05',
    createdAt: new Date('2023-05-08'),
    updatedAt: new Date('2024-02-28')
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    doctorName: 'Dr. Smith',
    date: new Date('2024-03-25'),
    time: '09:00',
    duration: 30,
    type: 'follow-up',
    status: 'scheduled',
    notes: 'Diabetes follow-up appointment',
    createdAt: new Date('2024-03-20')
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Michael Chen',
    date: new Date('2024-03-25'),
    time: '10:30',
    duration: 45,
    type: 'consultation',
    status: 'scheduled',
    doctorName: 'Dr. Johnson',
    notes: 'Annual physical examination',
    createdAt: new Date('2024-03-18')
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Emily Rodriguez',
    date: new Date('2024-03-26'),
    time: '14:00',
    duration: 30,
    type: 'follow-up',
    status: 'scheduled',
    doctorName: 'Dr. Brown',
    notes: 'Anxiety medication review',
    createdAt: new Date('2024-03-19')
  },
  {
    id: '4',
    patientId: '4',
    patientName: 'Robert Williams',
    date: new Date('2024-03-24'),
    time: '11:00',
    duration: 60,
    type: 'procedure',
    status: 'completed',
    doctorName: 'Dr. Wilson',
    notes: 'Blood pressure monitoring',
    createdAt: new Date('2024-03-15')
  },
  {
    id: '5',
    patientId: '5',
    patientName: 'Jessica Davis',
    date: new Date('2024-03-27'),
    time: '15:30',
    duration: 30,
    type: 'consultation',
    status: 'scheduled',
    doctorName: 'Dr. Lee',
    notes: 'Thyroid level check',
    createdAt: new Date('2024-03-21')
  }
];

export const dashboardStats: DashboardStats = {
  totalPatients: 156,
  activePatients: 142,
  todayAppointments: 8,
  upcomingAppointments: 24,
  monthlyGrowth: 12.5
};

export const monthlyAppointmentData = [
  { month: 'Jan', appointments: 45 },
  { month: 'Feb', appointments: 52 },
  { month: 'Mar', appointments: 48 },
  { month: 'Apr', appointments: 61 },
  { month: 'May', appointments: 55 },
  { month: 'Jun', appointments: 67 }
];

export const appointmentTypeData = [
  { name: 'Consultation', value: 35, fill: 'var(--color-chart-1)' },
  { name: 'Follow-up', value: 45, fill: 'var(--color-chart-2)' },
  { name: 'Procedure', value: 15, fill: 'var(--color-chart-3)' },
  { name: 'Emergency', value: 5, fill: 'var(--color-chart-4)' }
];

export const mockDoctors: Doctor[] = [
  {
    id: 'DOC001',
    name: 'Dr. Sarah Wilson',
    firstName: 'Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@hospital.com',
    phone: '(555) 234-5678',
    dateOfBirth: '1980-05-15',
    gender: 'female',
    specialty: 'Cardiology',
    specialization: 'Cardiology',
    department: 'Cardiology',
    experience: 15,
    rating: 4.8,
    qualifications: ['MD', 'FACC', 'Board Certified Cardiologist'],
    licenseNumber: 'MD123456',
    address: {
      street: '789 Medical Center Dr',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62701'
    },
    emergencyContact: {
      name: 'John Wilson',
      phone: '(555) 234-5679',
      relationship: 'Spouse'
    },
    schedule: {
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      startTime: '08:00',
      endTime: '17:00',
      slotDuration: 30
    },
    status: 'active',
    joinDate: new Date('2018-03-15'),
    createdAt: new Date('2018-03-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'DOC002',
    name: 'Dr. Michael Johnson',
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'michael.johnson@hospital.com',
    phone: '(555) 345-6789',
    dateOfBirth: '1975-09-22',
    gender: 'male',
    specialty: 'Neurology',
    specialization: 'Neurology',
    department: 'Neurology',
    experience: 18,
    rating: 4.9,
    qualifications: ['MD', 'PhD', 'Board Certified Neurologist'],
    licenseNumber: 'MD789123',
    address: {
      street: '456 Healthcare Blvd',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62702'
    },
    emergencyContact: {
      name: 'Lisa Johnson',
      phone: '(555) 345-6790',
      relationship: 'Wife'
    },
    schedule: {
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      startTime: '09:00',
      endTime: '18:00',
      slotDuration: 45
    },
    status: 'active',
    joinDate: new Date('2015-08-20'),
    createdAt: new Date('2015-08-20'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: 'DOC003',
    name: 'Dr. Emily Brown',
    firstName: 'Emily',
    lastName: 'Brown',
    email: 'emily.brown@hospital.com',
    phone: '(555) 456-7890',
    dateOfBirth: '1985-12-08',
    gender: 'female',
    specialty: 'Pediatrics',
    specialization: 'Pediatrics',
    department: 'Pediatrics',
    experience: 10,
    rating: 4.7,
    qualifications: ['MD', 'Board Certified Pediatrician'],
    licenseNumber: 'MD456789',
    address: {
      street: '321 Children Ave',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62703'
    },
    emergencyContact: {
      name: 'David Brown',
      phone: '(555) 456-7891',
      relationship: 'Husband'
    },
    schedule: {
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
      startTime: '08:30',
      endTime: '16:30',
      slotDuration: 30
    },
    status: 'active',
    joinDate: new Date('2020-06-15'),
    createdAt: new Date('2020-06-15'),
    updatedAt: new Date('2024-03-05')
  },
  {
    id: 'DOC004',
    name: 'Dr. James Lee',
    firstName: 'James',
    lastName: 'Lee',
    email: 'james.lee@hospital.com',
    phone: '(555) 567-8901',
    dateOfBirth: '1982-04-12',
    gender: 'male',
    specialty: 'Orthopedics',
    specialization: 'Orthopedics',
    department: 'Orthopedics',
    experience: 12,
    rating: 4.6,
    qualifications: ['MD', 'Board Certified Orthopedic Surgeon'],
    licenseNumber: 'MD567890',
    address: {
      street: '654 Bone Street',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62704'
    },
    emergencyContact: {
      name: 'Amy Lee',
      phone: '(555) 567-8902',
      relationship: 'Wife'
    },
    schedule: {
      workingDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      startTime: '07:00',
      endTime: '16:00',
      slotDuration: 60
    },
    status: 'active',
    joinDate: new Date('2019-09-01'),
    createdAt: new Date('2019-09-01'),
    updatedAt: new Date('2024-02-28')
  },
  {
    id: 'DOC005',
    name: 'Dr. Maria Garcia',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@hospital.com',
    phone: '(555) 678-9012',
    dateOfBirth: '1978-11-25',
    gender: 'female',
    specialty: 'Dermatology',
    specialization: 'Dermatology',
    department: 'Dermatology',
    experience: 14,
    rating: 4.9,
    qualifications: ['MD', 'Board Certified Dermatologist'],
    licenseNumber: 'MD678901',
    address: {
      street: '987 Skin Care Lane',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62705'
    },
    emergencyContact: {
      name: 'Carlos Garcia',
      phone: '(555) 678-9013',
      relationship: 'Husband'
    },
    schedule: {
      workingDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
      startTime: '09:00',
      endTime: '17:00',
      slotDuration: 30
    },
    status: 'active',
    joinDate: new Date('2017-05-10'),
    createdAt: new Date('2017-05-10'),
    updatedAt: new Date('2024-03-15')
  },
  {
    id: 'DOC006',
    name: 'Dr. Robert Smith',
    firstName: 'Robert',
    lastName: 'Smith',
    email: 'robert.smith@hospital.com',
    phone: '(555) 789-0123',
    dateOfBirth: '1970-07-18',
    gender: 'male',
    specialty: 'General Medicine',
    specialization: 'General Medicine',
    department: 'Internal Medicine',
    experience: 25,
    rating: 4.5,
    qualifications: ['MD', 'Board Certified Internal Medicine'],
    licenseNumber: 'MD789012',
    address: {
      street: '123 General Ave',
      city: 'Springfield',
      state: 'IL',
      zipCode: '62706'
    },
    emergencyContact: {
      name: 'Susan Smith',
      phone: '(555) 789-0124',
      relationship: 'Wife'
    },
    schedule: {
      workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      startTime: '08:00',
      endTime: '18:00',
      slotDuration: 30
    },
    status: 'active',
    joinDate: new Date('2010-01-15'),
    createdAt: new Date('2010-01-15'),
    updatedAt: new Date('2024-01-30')
  }
];