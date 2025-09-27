import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { TooltipProvider } from "./components/ui/tooltip";
import { AppSidebar } from "./components/AppSidebar";
import { Dashboard } from "./components/Dashboard";
import { PatientList } from "./components/PatientList";
import { PatientDetails } from "./components/PatientDetails";
import { DoctorPatientList } from "./components/DoctorPatientList";
import { DoctorPatientDetails } from "./components/DoctorPatientDetails";
import { PatientForm } from "./components/PatientForm";
import { PatientRegistrationForm } from "./components/PatientRegistrationForm";
import { AppointmentBooking } from "./components/AppointmentBooking";
import { Appointments } from "./components/Appointments";
import { MedicalRecords } from "./components/MedicalRecords";
import { DoctorSchedule } from "./components/DoctorSchedule";
import { AdminPanel } from "./components/AdminPanel";
import { DoctorForm } from "./components/DoctorForm";
import { AdminDoctors } from "./components/AdminDoctors";
import { AdminPatients } from "./components/AdminPatients";
import { AdminAppointments } from "./components/AdminAppointments";
import { AdminReports } from "./components/AdminReports";
import { DoctorAvailability } from "./components/DoctorAvailability";
import { LoginPage } from "./components/LoginPage";
import { Patient, Doctor } from "./types/patient";
import { AppointmentRequest } from "./types/appointment";
import { toast } from "sonner";

type View = 'dashboard' | 'patients' | 'appointments' | 'appointment-booking' | 'patient-details' | 'patient-form' | 'patient-registration' | 'medical-records' | 'doctor-schedule' | 'admin-panel' | 'doctor-form' | 'admin-doctors' | 'admin-patients' | 'admin-appointments' | 'admin-reports' | 'doctor-availability' | 'doctor-patients' | 'doctor-patient-details';
type UserType = 'patient' | 'doctor' | 'admin' | null;

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isDoctorEditing, setIsDoctorEditing] = useState(false);
  const [isPatientRegistration, setIsPatientRegistration] = useState(false);
  const [userType, setUserType] = useState<UserType>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (type: 'patient' | 'doctor' | 'admin') => {
    setUserType(type);
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUserType(null);
    setIsLoggedIn(false);
    setCurrentView('dashboard');
    setSelectedPatient(null);
    setSelectedDoctor(null);
    setIsEditing(false);
    setIsDoctorEditing(false);
    setIsPatientRegistration(false);
  };

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsEditing(false);
    setCurrentView('patient-details');
  };

  const handleDoctorPatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setCurrentView('doctor-patient-details');
  };

  const handleBackToDoctorPatients = () => {
    setSelectedPatient(null);
    setCurrentView('doctor-patients');
  };

  const handleEditPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsEditing(true);
    setCurrentView('patient-form');
  };

  const handleAddPatient = () => {
    setSelectedPatient(null);
    setIsEditing(false);
    setCurrentView('patient-form');
  };

  const handleRegisterPatient = () => {
    setSelectedPatient(null);
    setIsPatientRegistration(true);
    setCurrentView('patient-registration');
  };

  const handleEditPatientAdmin = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsPatientRegistration(true);
    setCurrentView('patient-registration');
  };

  const handleSavePatient = (patientData: Partial<Patient>) => {
    if (selectedPatient && isEditing) {
      toast.success('Patient updated successfully!');
    } else {
      toast.success('Patient added successfully!');
    }
    setCurrentView('patients');
  };

  const handleSavePatientRegistration = (patientData: Partial<Patient>) => {
    if (selectedPatient && isPatientRegistration) {
      toast.success('Patient information updated successfully!');
    } else {
      toast.success('Patient registered successfully!');
    }
    setCurrentView('admin-panel');
  };

  const handleBackToPatientRegistration = () => {
    setSelectedPatient(null);
    setIsPatientRegistration(false);
    setCurrentView('admin-panel');
  };

  const handleBackToPatients = () => {
    setSelectedPatient(null);
    setIsEditing(false);
    setCurrentView('patients');
  };

  const handleAddDoctor = () => {
    setSelectedDoctor(null);
    setIsDoctorEditing(false);
    setCurrentView('doctor-form');
  };

  const handleEditDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsDoctorEditing(true);
    setCurrentView('doctor-form');
  };

  const handleSaveDoctor = (doctorData: Partial<Doctor>) => {
    if (selectedDoctor && isDoctorEditing) {
      toast.success('Doctor updated successfully!');
    } else {
      toast.success('Doctor registered successfully!');
    }
    setCurrentView('admin-panel');
  };

  const handleBackToAdmin = () => {
    setSelectedDoctor(null);
    setIsDoctorEditing(false);
    setCurrentView('admin-panel');
  };

  const handleBookAppointment = () => {
    setCurrentView('appointment-booking');
  };

  const handleAppointmentRequestSubmitted = (request: AppointmentRequest) => {
    // In real app, this would save to backend
    console.log('Appointment request submitted:', request);
    toast.success('Appointment request submitted successfully!');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  const handleViewChange = (view: View) => {
    setCurrentView(view);
    setSelectedPatient(null);
    setSelectedDoctor(null);
    setIsEditing(false);
    setIsDoctorEditing(false);
    setIsPatientRegistration(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userType={userType || undefined} onBookAppointment={handleBookAppointment} />;
      case 'patients':
        return (
          <PatientList
            onPatientSelect={handlePatientSelect}
            onAddPatient={handleAddPatient}
          />
        );
      case 'doctor-patients':
        return (
          <DoctorPatientList
            onPatientSelect={handleDoctorPatientSelect}
          />
        );
      case 'doctor-patient-details':
        return selectedPatient ? (
          <DoctorPatientDetails
            patient={selectedPatient}
            onBack={handleBackToDoctorPatients}
          />
        ) : null;
      case 'patient-details':
        return selectedPatient ? (
          <PatientDetails
            patient={selectedPatient}
            onBack={handleBackToPatients}
            onEdit={handleEditPatient}
          />
        ) : null;
      case 'patient-form':
        return (
          <PatientForm
            patient={isEditing && selectedPatient ? selectedPatient : undefined}
            onBack={handleBackToPatients}
            onSave={handleSavePatient}
          />
        );
      case 'patient-registration':
        return (
          <PatientRegistrationForm
            patient={isPatientRegistration && selectedPatient ? selectedPatient : undefined}
            onBack={handleBackToPatientRegistration}
            onSave={handleSavePatientRegistration}
          />
        );
      case 'appointments':
        return <Appointments userType={userType || undefined} />;
      case 'medical-records':
        return <MedicalRecords />;
      case 'doctor-schedule':
        return <DoctorSchedule />;
      case 'admin-panel':
        return (
          <AdminPanel 
            onAddDoctor={handleAddDoctor}
            onEditDoctor={handleEditDoctor}
            onAddPatient={handleRegisterPatient}
            onEditPatient={handleEditPatientAdmin}
          />
        );
      case 'doctor-form':
        return (
          <DoctorForm
            doctor={isDoctorEditing ? selectedDoctor || undefined : undefined}
            onBack={handleBackToAdmin}
            onSave={handleSaveDoctor}
          />
        );
      case 'appointment-booking':
        return (
          <AppointmentBooking
            patientId="PAT001" // In real app, this would come from auth context
            onBack={handleBackToDashboard}
            onRequestSubmitted={handleAppointmentRequestSubmitted}
          />
        );
      case 'admin-doctors':
        return (
          <AdminDoctors
            onAddDoctor={handleAddDoctor}
            onEditDoctor={handleEditDoctor}
          />
        );
      case 'admin-patients':
        return (
          <AdminPatients
            onAddPatient={handleRegisterPatient}
            onEditPatient={handleEditPatientAdmin}
          />
        );
      case 'admin-appointments':
        return <AdminAppointments />;
      case 'admin-reports':
        return <AdminReports />;
      case 'doctor-availability':
        return <DoctorAvailability />;
      default:
        return <Dashboard userType={userType || undefined} />;
    }
  };

  if (!isLoggedIn || !userType) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar 
          onViewChange={handleViewChange} 
          currentView={currentView} 
          userType={userType}
          onLogout={handleLogout}
          onRegisterDoctor={handleAddDoctor}
          onRegisterPatient={handleRegisterPatient}
        />
        <main className="flex-1 flex flex-col min-h-screen bg-gray-50">
          <header className="flex h-16 shrink-0 items-center gap-2 px-6 bg-white border-b border-gray-200 shadow-sm">
            <SidebarTrigger className="-ml-1 hover:bg-gray-100 rounded-lg p-2" />
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-gray-900">HealthCare Pro</h2>
              <span className="text-sm text-gray-500">|</span>
              <span className="text-sm text-gray-600 capitalize">{userType} Portal</span>
            </div>
          </header>
          <div className="flex-1 p-6 overflow-auto">
            {renderContent()}
          </div>
        </main>
      </SidebarProvider>
    </TooltipProvider>
  );
}