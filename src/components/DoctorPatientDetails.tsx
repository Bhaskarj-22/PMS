import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowLeft, 
  Edit, 
  Phone, 
  Mail, 
  MapPin, 
  User, 
  Heart, 
  AlertTriangle, 
  Pill,
  Calendar,
  Clock,
  FileText,
  Upload,
  Plus,
  X,
  Save,
  Stethoscope,
  Activity
} from "lucide-react@0.487.0";
import { Patient } from "../types/patient";
import { mockAppointments } from "../data/mockData";
import { toast } from "sonner@2.0.3";

interface DoctorPatientDetailsProps {
  patient: Patient;
  onBack: () => void;
}

export function DoctorPatientDetails({ patient, onBack }: DoctorPatientDetailsProps) {
  const [newNote, setNewNote] = useState('');
  const [newAllergy, setNewAllergy] = useState('');
  const [newMedication, setNewMedication] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [isAddingAllergy, setIsAddingAllergy] = useState(false);
  const [isAddingMedication, setIsAddingMedication] = useState(false);
  const [patientData, setPatientData] = useState(patient);

  const patientAge = useMemo(() => {
    const today = new Date();
    const birth = new Date(patient.dateOfBirth);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  }, [patient.dateOfBirth]);

  const patientAppointments = useMemo(() => 
    mockAppointments.filter(apt => apt.patientId === patient.id), 
    [patient.id]
  );
  
  const upcomingAppointments = useMemo(() => 
    patientAppointments.filter(apt => new Date(apt.date) > new Date()),
    [patientAppointments]
  );

  const handleAddNote = () => {
    if (newNote.trim()) {
      // In real app, this would save to backend
      toast.success('Note added successfully');
      setNewNote('');
      setIsAddingNote(false);
    }
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setPatientData(prev => ({
        ...prev,
        allergies: [...prev.allergies, newAllergy.trim()]
      }));
      toast.success('Allergy added successfully');
      setNewAllergy('');
      setIsAddingAllergy(false);
    }
  };

  const handleRemoveAllergy = (index: number) => {
    setPatientData(prev => ({
      ...prev,
      allergies: prev.allergies.filter((_, i) => i !== index)
    }));
    toast.success('Allergy removed');
  };

  const handleAddMedication = () => {
    if (newMedication.trim()) {
      setPatientData(prev => ({
        ...prev,
        medications: [...prev.medications, newMedication.trim()]
      }));
      toast.success('Medication added successfully');
      setNewMedication('');
      setIsAddingMedication(false);
    }
  };

  const handleRemoveMedication = (index: number) => {
    setPatientData(prev => ({
      ...prev,
      medications: prev.medications.filter((_, i) => i !== index)
    }));
    toast.success('Medication removed');
  };

  const handleUploadPrescription = () => {
    // In real app, this would open file picker
    toast.success('Prescription upload feature would open here');
  };

  const handleRequestTestReport = () => {
    // In real app, this would create a test request
    toast.success('Test report request sent');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patients
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{patientData.firstName} {patientData.lastName}</h1>
            <p className="text-gray-600 mt-1">
              Patient ID: {patientData.id} • {patientAge} years old • {patientData.gender}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleUploadPrescription}>
            <Upload className="h-4 w-4 mr-2" />
            Upload Prescription
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="medical">Medical History</TabsTrigger>
          <TabsTrigger value="allergies">Clinical Note</TabsTrigger>
          <TabsTrigger value="appointments">Medical Records</TabsTrigger>
        </TabsList>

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
                  Patient's personal details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Full Name</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">
                      {patientData.firstName} {patientData.lastName}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Date of Birth</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">
                      {new Date(patientData.dateOfBirth).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Gender</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border capitalize">
                      {patientData.gender || 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Blood Type</label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">
                      {patientData.bloodGroup || patientData.bloodType}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      Email
                    </label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">{patientData.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      Phone
                    </label>
                    <p className="text-sm bg-gray-50 p-2 rounded border">{patientData.phone}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Insurance Information</label>
                  <p className="text-sm bg-gray-50 p-2 rounded border">
                    {patientData.insurance && typeof patientData.insurance === 'object' && patientData.insurance.provider
                      ? `${patientData.insurance.provider} - Policy #${patientData.insurance.policyNumber || 'N/A'}`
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
                    {patientData.address.street}, {patientData.address.city}, {patientData.address.state} {patientData.address.zipCode}
                  </p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600">Emergency Contact</label>
                  <div className="bg-gray-50 p-2 rounded border">
                    <p className="text-sm font-medium">{patientData.emergencyContact.name}</p>
                    <p className="text-xs text-gray-600">{patientData.emergencyContact.relationship}</p>
                    <p className="text-xs">{patientData.emergencyContact.phone}</p>
                  </div>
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
                    <div className="text-2xl font-bold text-blue-600">{patientData.medicalHistory.length}</div>
                    <div className="text-xs text-blue-700">Medical Records</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{patientData.allergies.length}</div>
                    <div className="text-xs text-red-700">Known Allergies</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{patientData.medications.length}</div>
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

        <TabsContent value="medical" className="space-y-6">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <Heart className="h-5 w-5 text-red-600" />
                Medical History
              </CardTitle>
              <CardDescription>Patient's medical conditions and health history</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {patientData.medicalHistory.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No medical history recorded</p>
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {patientData.medicalHistory.map((condition, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <Heart className="h-4 w-4 text-red-600" />
                      </div>
                      <span className="font-medium text-gray-900">{condition}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Allergies Section in Medical History */}
              <Separator className="my-6" />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    Allergies
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingAllergy(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Allergy
                  </Button>
                </div>
                
                {isAddingAllergy && (
                  <div className="flex gap-2 p-3 bg-gray-50 rounded-lg">
                    <Input
                      placeholder="Enter allergy (e.g., Penicillin)..."
                      value={newAllergy}
                      onChange={(e) => setNewAllergy(e.target.value)}
                      className="flex-1"
                    />
                    <Button size="sm" onClick={handleAddAllergy}>
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        setIsAddingAllergy(false);
                        setNewAllergy('');
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
                <div className="grid gap-3 md:grid-cols-2">
                  {patientData.allergies.map((allergy, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-red-100 rounded-lg">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                        </div>
                        <span className="font-medium text-gray-900">{allergy}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveAllergy(index)}
                        className="hover:bg-red-100 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Medications */}
              <Separator className="my-6" />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Pill className="h-5 w-5 text-green-600" />
                    Current Medications
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingMedication(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Medication
                  </Button>
                </div>
                
                {isAddingMedication && (
                  <div className="flex gap-2 p-3 bg-gray-50 rounded-lg">
                    <Input
                      placeholder="Enter medication name and dosage..."
                      value={newMedication}
                      onChange={(e) => setNewMedication(e.target.value)}
                      className="flex-1"
                    />
                    <Button size="sm" onClick={handleAddMedication}>
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        setIsAddingMedication(false);
                        setNewMedication('');
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
                <div className="grid gap-3 md:grid-cols-2">
                  {patientData.medications.map((medication, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <Pill className="h-4 w-4 text-green-600" />
                        </div>
                        <span className="font-medium text-gray-900">{medication}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveMedication(index)}
                        className="hover:bg-red-100 hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allergies" className="space-y-6">
          {/* Clinical Notes Section */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <CardTitle className="flex items-center justify-between text-gray-900">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Clinical Notes
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsAddingNote(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Note
                </Button>
              </CardTitle>
              <CardDescription>Add consultation notes and observations</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {isAddingNote && (
                <div className="space-y-3 p-4 bg-gray-50 rounded-lg mb-4">
                  <Textarea
                    placeholder="Enter clinical notes..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    rows={4}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleAddNote}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Note
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        setIsAddingNote(false);
                        setNewNote('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
              
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No clinical notes yet</p>
                <p className="text-sm">Click "Add Note" to start documenting</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments" className="space-y-6">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <FileText className="h-5 w-5 text-blue-600" />
                Medical Records
              </CardTitle>
              <CardDescription>Patient's medical documents and test results</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-4 border border-blue-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <FileText className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Blood Test Results</h4>
                      <p className="text-sm text-gray-600">Nov 10, 2024</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">Complete blood count and lipid panel results.</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Report
                  </Button>
                </div>

                <div className="p-4 border border-green-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Heart className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">ECG Report</h4>
                      <p className="text-sm text-gray-600">Oct 28, 2024</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">Electrocardiogram showing normal heart rhythm.</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Report
                  </Button>
                </div>

                <div className="p-4 border border-purple-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Activity className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">X-Ray Results</h4>
                      <p className="text-sm text-gray-600">Oct 15, 2024</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">Chest X-ray showing clear lungs, no abnormalities.</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Report
                  </Button>
                </div>

                <div className="p-4 border border-orange-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Stethoscope className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Physical Exam</h4>
                      <p className="text-sm text-gray-600">Oct 5, 2024</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">Annual physical examination - all systems normal.</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Report
                  </Button>
                </div>

                <div className="p-4 border border-red-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Allergy Test</h4>
                      <p className="text-sm text-gray-600">Sep 20, 2024</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">Comprehensive allergy panel - positive for pollen.</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Report
                  </Button>
                </div>

                <div className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Plus className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Upload New Record</h4>
                      <p className="text-sm text-gray-600">Add medical document</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">Upload test results, scans, or other medical documents.</p>
                  <Button variant="outline" size="sm" className="w-full" onClick={handleUploadPrescription}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload File
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}