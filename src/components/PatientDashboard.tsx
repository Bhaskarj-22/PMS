import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { AppointmentModal } from "./AppointmentModal";
import { 
  User, 
  Heart, 
  Calendar, 
  FileText, 
  Phone, 
  Mail, 
  MapPin, 
  UserCheck,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  Pill,
  Clock,
  Stethoscope,
  Download,
  Image
} from "lucide-react@0.487.0";
import { mockPatients } from "../data/mockData";

interface PatientDashboardProps {
  userType: 'patient' | 'doctor' | 'admin';
  onBookAppointment?: () => void;
}

export function PatientDashboard({ userType, onBookAppointment }: PatientDashboardProps) {
  // Mock current patient - in real app this would come from auth context
  const currentPatient = useMemo(() => mockPatients[0], []);
  
  const [medicalHistory, setMedicalHistory] = useState(() => currentPatient.medicalHistory || []);
  const [allergies, setAllergies] = useState(() => currentPatient.allergies || []);
  const [medications, setMedications] = useState(() => currentPatient.medications || []);
  
  const [newMedicalRecord, setNewMedicalRecord] = useState('');
  const [newAllergy, setNewAllergy] = useState('');
  const [newMedication, setNewMedication] = useState('');
  
  const [activeTab, setActiveTab] = useState('overview');
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);

  const addMedicalRecord = () => {
    if (newMedicalRecord.trim()) {
      setMedicalHistory([...medicalHistory, newMedicalRecord]);
      setNewMedicalRecord('');
    }
  };

  const addAllergy = () => {
    if (newAllergy.trim()) {
      setAllergies([...allergies, newAllergy]);
      setNewAllergy('');
    }
  };

  const addMedication = () => {
    if (newMedication.trim()) {
      setMedications([...medications, newMedication]);
      setNewMedication('');
    }
  };

  const removeMedicalRecord = (index: number) => {
    setMedicalHistory(medicalHistory.filter((_, i) => i !== index));
  };

  const removeAllergy = (index: number) => {
    setAllergies(allergies.filter((_, i) => i !== index));
  };

  const removeMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const upcomingAppointments = useMemo(() => [
    {
      id: 1,
      doctor: "Dr. Sarah Wilson",
      department: "Cardiology Department",
      date: "Nov 15, 2024",
      time: "10:30 AM",
      type: "Follow-up"
    },
    {
      id: 2,
      doctor: "Dr. Michael Johnson",
      department: "Neurology Department",
      date: "Nov 20, 2024",
      time: "2:00 PM",
      type: "Consultation"
    }
  ], []);

  const prescriptions = useMemo(() => [
    {
      id: 1,
      doctor: "Dr. Sarah Wilson",
      date: "Nov 10, 2024",
      medications: ["Lisinopril 10mg", "Metoprolol 25mg"],
      notes: "Continue medication as prescribed. Follow up in 2 weeks.",
      type: "prescription",
      downloadUrl: "#"
    },
    {
      id: 2,
      doctor: "Dr. Michael Johnson",
      date: "Oct 28, 2024",
      notes: "Patient shows good progress. Recommend physiotherapy sessions.",
      type: "doctor_note",
      downloadUrl: "#"
    },
    {
      id: 3,
      doctor: "Dr. Emily Brown",
      date: "Oct 15, 2024",
      medications: ["Ibuprofen 400mg", "Calcium supplement"],
      notes: "Take ibuprofen with food. Calcium supplement daily.",
      type: "prescription",
      downloadUrl: "#"
    }
  ], []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
          <User className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {currentPatient.firstName}!
          </h1>
          <p className="text-gray-600">Manage your health information and appointments</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-gray-100">
          <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
            Overview
          </TabsTrigger>
          <TabsTrigger value="medical-history" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
            Medical History
          </TabsTrigger>
          <TabsTrigger value="appointments" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
            Appointments
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
            Prescription & Doctor Note
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Personal Information - Read Only */}
            <Card className="shadow-sm border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Your personal details (managed by administrator)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Full Name</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">
                      {currentPatient.firstName} {currentPatient.lastName}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Date of Birth</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">
                      {new Date(currentPatient.dateOfBirth).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Gender</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border capitalize">
                      {currentPatient.gender || 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Blood Type</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">
                      {currentPatient.bloodType}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      Email
                    </label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">{currentPatient.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      Phone
                    </label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">{currentPatient.phone}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Insurance Information</label>
                  <p className="text-sm bg-gray-50 p-2 rounded border">
                    {currentPatient.insurance && typeof currentPatient.insurance === 'object' && currentPatient.insurance.provider
                      ? `${currentPatient.insurance.provider} - Policy #${currentPatient.insurance.policyNumber || 'N/A'}`
                      : 'Blue Cross Blue Shield - Policy #BC123456'
                    }
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    Address
                  </label>
                  <p className="text-sm bg-gray-50 p-2 rounded border">
                    {currentPatient.address.street}, {currentPatient.address.city}, {currentPatient.address.state} {currentPatient.address.zipCode}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-700 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      To update personal information, please contact the administration office.
                    </p>
                  </div>
                  <Button 
                    onClick={() => setShowAppointmentModal(true)}
                    className="w-full btn-gradient h-10"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Health Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{medicalHistory.length}</div>
                    <div className="text-xs text-blue-700">Medical Records</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{allergies.length}</div>
                    <div className="text-xs text-red-700">Known Allergies</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{medications.length}</div>
                    <div className="text-xs text-green-700">Current Medications</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-600">-</div>
                    <div className="text-xs text-gray-700">-</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Medical History Tab */}
        <TabsContent value="medical-history" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Medical History */}
            <Card className="shadow-sm border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-600" />
                  Medical History
                </CardTitle>
                <CardDescription>Add and manage your medical history</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add medical record..."
                    value={newMedicalRecord}
                    onChange={(e) => setNewMedicalRecord(e.target.value)}
                    className="h-9"
                  />
                  <Button onClick={addMedicalRecord} size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {medicalHistory.map((record, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-green-50 rounded border border-green-200">
                      <span className="text-sm flex-1">{record}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMedicalRecord(index)}
                        className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {medicalHistory.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">No medical history added yet</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Allergies */}
            <Card className="shadow-sm border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  Allergies
                </CardTitle>
                <CardDescription>Track your known allergies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add allergy..."
                    value={newAllergy}
                    onChange={(e) => setNewAllergy(e.target.value)}
                    className="h-9"
                  />
                  <Button onClick={addAllergy} size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {allergies.map((allergy, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-red-50 rounded border border-red-200">
                      <span className="text-sm flex-1">{allergy}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeAllergy(index)}
                        className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {allergies.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">No allergies recorded</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Current Medications */}
            <Card className="shadow-sm border-l-4 border-l-purple-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-purple-600" />
                  Current Medications
                </CardTitle>
                <CardDescription>Manage your current medications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add medication..."
                    value={newMedication}
                    onChange={(e) => setNewMedication(e.target.value)}
                    className="h-9"
                  />
                  <Button onClick={addMedication} size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {medications.map((medication, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-purple-50 rounded border border-purple-200">
                      <span className="text-sm flex-1">{medication}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMedication(index)}
                        className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {medications.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-4">No medications listed</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Appointments Tab */}
        <TabsContent value="appointments" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Your Appointments</h2>
              <p className="text-gray-600">Manage your upcoming appointments</p>
            </div>
            <Button 
              onClick={() => setShowAppointmentModal(true)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Schedule Appointment
            </Button>
          </div>

          <div className="grid gap-4">
            {upcomingAppointments.map((appointment) => (
              <Card key={appointment.id} className="shadow-sm border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                        <Stethoscope className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{appointment.doctor}</h4>
                        <p className="text-sm text-blue-600 font-medium">{appointment.department}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {appointment.date}
                          </span>
                          <span className="text-sm text-gray-600 flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {appointment.time}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200">
                        {appointment.type}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {upcomingAppointments.length === 0 && (
              <Card className="shadow-sm">
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500">No upcoming appointments</p>
                  <Button 
                    onClick={() => setShowAppointmentModal(true)}
                    className="mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Schedule Your First Appointment
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Prescriptions & Doctor Notes Tab */}
        <TabsContent value="prescriptions" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Prescriptions & Doctor Notes</h2>
            <p className="text-gray-600">View and download your prescriptions and doctor notes</p>
          </div>

          <div className="space-y-4">
            {prescriptions.map((item) => (
              <Card key={item.id} className="shadow-sm border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${
                        item.type === 'prescription' 
                          ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                          : 'bg-gradient-to-br from-blue-500 to-purple-600'
                      }`}>
                        {item.type === 'prescription' ? (
                          <Pill className="h-6 w-6 text-white" />
                        ) : (
                          <FileText className="h-6 w-6 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{item.doctor}</h4>
                          <Badge className={`${
                            item.type === 'prescription'
                              ? 'bg-green-100 text-green-800 border-green-200'
                              : 'bg-blue-100 text-blue-800 border-blue-200'
                          }`}>
                            {item.type === 'prescription' ? 'Prescription' : 'Doctor Note'}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{item.date}</p>
                        
                        {item.medications && (
                          <div className="mb-3">
                            <p className="text-sm font-medium text-gray-700 mb-1">Medications:</p>
                            <div className="flex flex-wrap gap-2">
                              {item.medications.map((med, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {med}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-700">
                            <span className="font-medium">Notes: </span>
                            {item.notes}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(item.downloadUrl, '_blank')}
                        className="hover:bg-green-50 hover:border-green-200"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="hover:bg-blue-50 hover:border-blue-200"
                      >
                        <Image className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {prescriptions.length === 0 && (
              <Card className="shadow-sm">
                <CardContent className="p-8 text-center">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500">No prescriptions or doctor notes available</p>
                  <p className="text-sm text-gray-400">Your prescriptions and notes will appear here after doctor visits</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Appointment Modal */}
      <AppointmentModal 
        isOpen={showAppointmentModal}
        onClose={() => setShowAppointmentModal(false)}
      />
    </div>
  );
}