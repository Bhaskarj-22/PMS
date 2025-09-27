import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Alert, AlertDescription } from "./ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  Calendar,
  Clock,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Plus,
  Trash2,
  Edit,
  Bell
} from "lucide-react@0.487.0";
import { mockPatients } from "../data/mockData";
import { AppointmentRequest, TimeSlot, Appointment } from "../types/appointment";
import { format } from "../utils/dateUtils";
import { toast } from "sonner@2.0.3";

interface DoctorAppointmentManagementProps {
  doctorId: string;
  doctorName: string;
}

// Mock appointment requests
const mockAppointmentRequests: AppointmentRequest[] = [
  {
    id: 'REQ001',
    patientId: 'PAT001',
    doctorId: 'DOC001',
    timeSlotId: 'TS001',
    requestDate: new Date('2024-11-20'),
    status: 'pending',
    reason: 'Regular checkup and blood pressure monitoring',
    notes: 'Has been experiencing occasional chest pain'
  },
  {
    id: 'REQ002',
    patientId: 'PAT002',
    doctorId: 'DOC001',
    timeSlotId: 'TS002',
    requestDate: new Date('2024-11-19'),
    status: 'pending',
    reason: 'Follow-up for previous heart condition',
  },
  {
    id: 'REQ003',
    patientId: 'PAT003',
    doctorId: 'DOC001',
    timeSlotId: 'TS004',
    requestDate: new Date('2024-11-18'),
    status: 'approved',
    reason: 'Cardiac consultation',
    approvedDate: new Date('2024-11-19')
  }
];

// Mock confirmed appointments
const mockAppointments: Appointment[] = [
  {
    id: 'APT001',
    patientId: 'PAT003',
    doctorId: 'DOC001',
    timeSlotId: 'TS004',
    date: '2024-11-26',
    startTime: '14:00',
    endTime: '14:30',
    status: 'scheduled',
    type: 'consultation',
    reason: 'Cardiac consultation',
    createdAt: new Date('2024-11-19'),
    updatedAt: new Date('2024-11-19')
  }
];

// Mock time slots for slot management
const mockDoctorTimeSlots: TimeSlot[] = [
  { id: 'TS001', doctorId: 'DOC001', date: '2024-11-25', startTime: '09:00', endTime: '09:30', isAvailable: true },
  { id: 'TS002', doctorId: 'DOC001', date: '2024-11-25', startTime: '10:00', endTime: '10:30', isAvailable: true },
  { id: 'TS003', doctorId: 'DOC001', date: '2024-11-25', startTime: '11:00', endTime: '11:30', isAvailable: false },
  { id: 'TS004', doctorId: 'DOC001', date: '2024-11-26', startTime: '14:00', endTime: '14:30', isAvailable: false },
  { id: 'TS005', doctorId: 'DOC001', date: '2024-11-26', startTime: '15:00', endTime: '15:30', isAvailable: true },
];

export function DoctorAppointmentManagement({ doctorId, doctorName }: DoctorAppointmentManagementProps) {
  const [activeTab, setActiveTab] = useState('pending-requests');
  const [selectedRequest, setSelectedRequest] = useState<AppointmentRequest | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [newSlotDate, setNewSlotDate] = useState('');
  const [newSlotStartTime, setNewSlotStartTime] = useState('');
  const [newSlotEndTime, setNewSlotEndTime] = useState('');

  const pendingRequests = mockAppointmentRequests.filter(req => req.doctorId === doctorId && req.status === 'pending');
  const approvedRequests = mockAppointmentRequests.filter(req => req.doctorId === doctorId && req.status === 'approved');
  const upcomingAppointments = mockAppointments.filter(apt => apt.doctorId === doctorId && apt.status === 'scheduled');
  const doctorTimeSlots = mockDoctorTimeSlots.filter(slot => slot.doctorId === doctorId);

  const getPatientInfo = (patientId: string) => {
    return mockPatients.find(p => p.id === patientId);
  };

  const getTimeSlotInfo = (timeSlotId: string) => {
    return mockDoctorTimeSlots.find(ts => ts.id === timeSlotId);
  };

  const handleApproveRequest = (request: AppointmentRequest) => {
    toast.success(`Appointment approved for ${getPatientInfo(request.patientId)?.firstName}`);
    // In real app, this would update the backend
  };

  const handleRejectRequest = (request: AppointmentRequest) => {
    if (!rejectionReason.trim()) {
      toast.error('Please provide a reason for rejection');
      return;
    }
    toast.success(`Appointment rejected with reason provided`);
    setSelectedRequest(null);
    setRejectionReason('');
    // In real app, this would update the backend
  };

  const handleAddTimeSlot = () => {
    if (!newSlotDate || !newSlotStartTime || !newSlotEndTime) {
      toast.error('Please fill in all fields for the new time slot');
      return;
    }

    if (newSlotStartTime >= newSlotEndTime) {
      toast.error('End time must be after start time');
      return;
    }

    toast.success('New time slot added successfully');
    setNewSlotDate('');
    setNewSlotStartTime('');
    setNewSlotEndTime('');
    // In real app, this would update the backend
  };

  const toggleSlotAvailability = (slotId: string) => {
    toast.success('Slot availability updated');
    // In real app, this would update the backend
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointment Management</h1>
          <p className="text-gray-600 mt-2">Manage your appointment requests and schedule</p>
        </div>
        <Badge className="bg-green-100 text-green-800 border-green-200">
          Dr. {doctorName}
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Bell className="h-5 w-5 text-orange-600" />
              <span className="text-2xl font-bold text-orange-600">{pendingRequests.length}</span>
            </div>
            <p className="text-sm text-gray-600">Pending Requests</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">{upcomingAppointments.length}</span>
            </div>
            <p className="text-sm text-gray-600">Upcoming Appointments</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">{doctorTimeSlots.filter(s => s.isAvailable).length}</span>
            </div>
            <p className="text-sm text-gray-600">Available Slots</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-purple-600" />
              <span className="text-2xl font-bold text-purple-600">{approvedRequests.length}</span>
            </div>
            <p className="text-sm text-gray-600">Approved Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Card className="shadow-sm">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <CardHeader>
            <TabsList className="grid w-full grid-cols-4 bg-gray-100">
              <TabsTrigger value="pending-requests" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                Pending Requests ({pendingRequests.length})
              </TabsTrigger>
              <TabsTrigger value="scheduled" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                Scheduled
              </TabsTrigger>
              <TabsTrigger value="time-slots" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                Time Slots
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                History
              </TabsTrigger>
            </TabsList>
          </CardHeader>

          <CardContent>
            {/* Pending Requests Tab */}
            <TabsContent value="pending-requests" className="space-y-4">
              {pendingRequests.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Bell className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No pending appointment requests</p>
                  <p className="text-sm">New requests will appear here for your review</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingRequests.map((request) => {
                    const patient = getPatientInfo(request.patientId);
                    const timeSlot = getTimeSlotInfo(request.timeSlotId);
                    
                    return (
                      <Card key={request.id} className="border-l-4 border-l-orange-500">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 space-y-3">
                              <div className="flex items-center gap-4">
                                <div className="p-2 bg-blue-100 rounded-full">
                                  <User className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                  <h3 className="font-semibold text-gray-900">
                                    {patient?.firstName} {patient?.lastName}
                                  </h3>
                                  <p className="text-sm text-gray-600">Patient ID: {request.patientId}</p>
                                </div>
                                <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                                  {request.status}
                                </Badge>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-sm text-gray-600">Requested Date & Time</Label>
                                  <p className="font-medium">
                                    {timeSlot && format(new Date(timeSlot.date), 'EEEE, MMMM d, yyyy')}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {timeSlot?.startTime} - {timeSlot?.endTime}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-sm text-gray-600">Request Date</Label>
                                  <p className="text-sm">{format(request.requestDate, 'MMM d, yyyy h:mm a')}</p>
                                </div>
                              </div>
                              
                              <div>
                                <Label className="text-sm text-gray-600">Reason for Visit</Label>
                                <p className="font-medium">{request.reason}</p>
                              </div>
                              
                              {request.notes && (
                                <div>
                                  <Label className="text-sm text-gray-600">Additional Notes</Label>
                                  <p className="text-sm bg-gray-50 p-2 rounded border">{request.notes}</p>
                                </div>
                              )}

                              {patient && (
                                <div>
                                  <Label className="text-sm text-gray-600">Patient Contact</Label>
                                  <div className="text-sm space-y-1">
                                    <p>📧 {patient.email}</p>
                                    <p>📞 {patient.phone}</p>
                                  </div>
                                </div>
                              )}
                            </div>
                            
                            <div className="flex flex-col gap-2 ml-6">
                              <Button
                                onClick={() => handleApproveRequest(request)}
                                className="bg-green-600 hover:bg-green-700 text-white"
                                size="sm"
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve
                              </Button>
                              
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    onClick={() => setSelectedRequest(request)}
                                  >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Reject Appointment Request</DialogTitle>
                                    <DialogDescription>
                                      Please provide a reason for rejecting this appointment request. 
                                      The patient will be notified with your message.
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div>
                                      <Label htmlFor="rejection-reason">Reason for Rejection *</Label>
                                      <Textarea
                                        id="rejection-reason"
                                        placeholder="e.g., Time slot no longer available, need to reschedule..."
                                        value={rejectionReason}
                                        onChange={(e) => setRejectionReason(e.target.value)}
                                        rows={4}
                                      />
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button
                                      variant="outline"
                                      onClick={() => {
                                        setSelectedRequest(null);
                                        setRejectionReason('');
                                      }}
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      onClick={() => selectedRequest && handleRejectRequest(selectedRequest)}
                                      className="bg-red-600 hover:bg-red-700 text-white"
                                    >
                                      Reject Request
                                    </Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                              
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* Scheduled Appointments Tab */}
            <TabsContent value="scheduled" className="space-y-4">
              {upcomingAppointments.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No scheduled appointments</p>
                  <p className="text-sm">Approved appointments will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => {
                    const patient = getPatientInfo(appointment.patientId);
                    
                    return (
                      <Card key={appointment.id} className="border-l-4 border-l-green-500">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-green-100 rounded-full">
                                <User className="h-6 w-6 text-green-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900">
                                  {patient?.firstName} {patient?.lastName}
                                </h3>
                                <p className="text-sm text-gray-600">{appointment.reason}</p>
                                <div className="flex items-center gap-4 mt-1">
                                  <span className="text-sm text-gray-500">
                                    📅 {format(new Date(appointment.date), 'EEEE, MMMM d')}
                                  </span>
                                  <span className="text-sm text-gray-500">
                                    🕐 {appointment.startTime} - {appointment.endTime}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className="bg-green-100 text-green-800 border-green-200">
                                {appointment.status}
                              </Badge>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* Time Slots Management Tab */}
            <TabsContent value="time-slots" className="space-y-6">
              {/* Add New Time Slot */}
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5 text-blue-600" />
                    Add New Time Slot
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="slot-date">Date</Label>
                      <Input
                        id="slot-date"
                        type="date"
                        value={newSlotDate}
                        onChange={(e) => setNewSlotDate(e.target.value)}
                        min={format(new Date(), 'yyyy-MM-dd')}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="slot-start">Start Time</Label>
                      <Input
                        id="slot-start"
                        type="time"
                        value={newSlotStartTime}
                        onChange={(e) => setNewSlotStartTime(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="slot-end">End Time</Label>
                      <Input
                        id="slot-end"
                        type="time"
                        value={newSlotEndTime}
                        onChange={(e) => setNewSlotEndTime(e.target.value)}
                      />
                    </div>
                  </div>
                  <Button onClick={handleAddTimeSlot} className="mt-4 btn-gradient">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Time Slot
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Time Slots */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    Your Time Slots
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {doctorTimeSlots.map((slot) => (
                      <div key={slot.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${slot.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                          <div>
                            <p className="font-medium">
                              {format(new Date(slot.date), 'EEEE, MMMM d, yyyy')}
                            </p>
                            <p className="text-sm text-gray-600">
                              {slot.startTime} - {slot.endTime}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={slot.isAvailable ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}>
                            {slot.isAvailable ? 'Available' : 'Booked'}
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleSlotAvailability(slot.id)}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            {slot.isAvailable ? 'Disable' : 'Enable'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history" className="space-y-4">
              <div className="text-center py-12 text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Appointment history will be shown here</p>
                <p className="text-sm">Past appointments and their details</p>
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}