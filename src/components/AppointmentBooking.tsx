import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Stethoscope, 
  Search,
  Filter,
  ChevronRight,
  CheckCircle,
  AlertCircle
} from "lucide-react@0.487.0";
import { mockDoctors } from "../data/mockData";
import { Doctor } from "../types/patient";
import { TimeSlot, AppointmentRequest } from "../types/appointment";
import { format } from "../utils/dateUtils";
import { cn } from "./ui/utils";
import { toast } from "sonner@2.0.3";

interface AppointmentBookingProps {
  patientId: string;
  onBack: () => void;
  onRequestSubmitted: (request: AppointmentRequest) => void;
}

// Mock time slots data
const mockTimeSlots: TimeSlot[] = [
  // Dr. Sarah Wilson (DOC001) - Cardiology
  { id: 'TS001', doctorId: 'DOC001', date: '2024-11-25', startTime: '09:00', endTime: '09:30', isAvailable: true },
  { id: 'TS002', doctorId: 'DOC001', date: '2024-11-25', startTime: '10:00', endTime: '10:30', isAvailable: true },
  { id: 'TS003', doctorId: 'DOC001', date: '2024-11-25', startTime: '11:00', endTime: '11:30', isAvailable: false },
  { id: 'TS004', doctorId: 'DOC001', date: '2024-11-26', startTime: '14:00', endTime: '14:30', isAvailable: true },
  { id: 'TS005', doctorId: 'DOC001', date: '2024-11-26', startTime: '15:00', endTime: '15:30', isAvailable: true },
  
  // Dr. Michael Johnson (DOC002) - Neurology
  { id: 'TS006', doctorId: 'DOC002', date: '2024-11-25', startTime: '10:30', endTime: '11:00', isAvailable: true },
  { id: 'TS007', doctorId: 'DOC002', date: '2024-11-25', startTime: '13:00', endTime: '13:30', isAvailable: true },
  { id: 'TS008', doctorId: 'DOC002', date: '2024-11-26', startTime: '09:30', endTime: '10:00', isAvailable: true },
  { id: 'TS009', doctorId: 'DOC002', date: '2024-11-26', startTime: '16:00', endTime: '16:30', isAvailable: false },
  
  // Dr. Emily Davis (DOC003) - Pediatrics
  { id: 'TS010', doctorId: 'DOC003', date: '2024-11-25', startTime: '08:30', endTime: '09:00', isAvailable: true },
  { id: 'TS011', doctorId: 'DOC003', date: '2024-11-25', startTime: '12:00', endTime: '12:30', isAvailable: true },
  { id: 'TS012', doctorId: 'DOC003', date: '2024-11-26', startTime: '11:30', endTime: '12:00', isAvailable: true },
];

export function AppointmentBooking({ patientId, onBack, onRequestSubmitted }: AppointmentBookingProps) {
  const [step, setStep] = useState<'doctor-selection' | 'slot-selection' | 'confirmation'>('doctor-selection');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [appointmentReason, setAppointmentReason] = useState('');
  const [appointmentNotes, setAppointmentNotes] = useState('');

  const specialties = [
    'all',
    ...Array.from(new Set(mockDoctors.map(d => d.specialization.toLowerCase())))
  ];

  const filteredDoctors = useMemo(() => {
    return mockDoctors.filter(doctor => {
      const matchesSearch = `${doctor.firstName} ${doctor.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialty = specialtyFilter === 'all' || doctor.specialization.toLowerCase() === specialtyFilter;
      const isActive = doctor.status === 'active';
      
      return matchesSearch && matchesSpecialty && isActive;
    });
  }, [searchTerm, specialtyFilter]);

  const availableTimeSlots = useMemo(() => {
    if (!selectedDoctor || !selectedDate) return [];
    
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return mockTimeSlots.filter(slot => 
      slot.doctorId === selectedDoctor.id && 
      slot.date === dateStr && 
      slot.isAvailable
    ).sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [selectedDoctor, selectedDate]);

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setStep('slot-selection');
  };

  const handleTimeSlotSelect = (timeSlot: TimeSlot) => {
    setSelectedTimeSlot(timeSlot);
  };

  const handleSubmitRequest = () => {
    if (!selectedDoctor || !selectedTimeSlot || !appointmentReason.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const request: AppointmentRequest = {
      id: `REQ${Date.now()}`,
      patientId,
      doctorId: selectedDoctor.id,
      timeSlotId: selectedTimeSlot.id,
      requestDate: new Date(),
      status: 'pending',
      reason: appointmentReason,
      notes: appointmentNotes || undefined
    };

    onRequestSubmitted(request);
    toast.success('Appointment request submitted successfully!');
    setStep('confirmation');
  };

  const resetBooking = () => {
    setSelectedDoctor(null);
    setSelectedTimeSlot(null);
    setAppointmentReason('');
    setAppointmentNotes('');
    setStep('doctor-selection');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onBack} className="hover:bg-blue-50">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <div>
          <h1 className="flex items-center gap-2">
            <CalendarIcon className="h-6 w-6 text-blue-600" />
            Book Appointment
          </h1>
          <p className="text-muted-foreground">Find a doctor and schedule your appointment</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <div className={`flex items-center ${step === 'doctor-selection' ? 'text-blue-600' : step === 'slot-selection' || step === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'doctor-selection' ? 'bg-blue-100 border-2 border-blue-600' : step === 'slot-selection' || step === 'confirmation' ? 'bg-green-100 border-2 border-green-600' : 'bg-gray-100 border-2 border-gray-300'}`}>
            {step === 'slot-selection' || step === 'confirmation' ? <CheckCircle className="h-4 w-4" /> : '1'}
          </div>
          <span className="ml-2 font-medium">Select Doctor</span>
        </div>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <div className={`flex items-center ${step === 'slot-selection' ? 'text-blue-600' : step === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'slot-selection' ? 'bg-blue-100 border-2 border-blue-600' : step === 'confirmation' ? 'bg-green-100 border-2 border-green-600' : 'bg-gray-100 border-2 border-gray-300'}`}>
            {step === 'confirmation' ? <CheckCircle className="h-4 w-4" /> : '2'}
          </div>
          <span className="ml-2 font-medium">Choose Time</span>
        </div>
        <ChevronRight className="h-4 w-4 text-gray-400" />
        <div className={`flex items-center ${step === 'confirmation' ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'confirmation' ? 'bg-green-100 border-2 border-green-600' : 'bg-gray-100 border-2 border-gray-300'}`}>
            {step === 'confirmation' ? <CheckCircle className="h-4 w-4" /> : '3'}
          </div>
          <span className="ml-2 font-medium">Confirm</span>
        </div>
      </div>

      {/* Doctor Selection Step */}
      {step === 'doctor-selection' && (
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-blue-600" />
              Choose Your Doctor
            </CardTitle>
            <CardDescription>
              Browse our available doctors and select one that matches your needs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search doctors by name or specialization..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger className="w-64">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All Specialties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  {specialties.slice(1).map(specialty => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty.charAt(0).toUpperCase() + specialty.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Doctor List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDoctors.map((doctor) => (
                <Card 
                  key={doctor.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-blue-200"
                  onClick={() => handleDoctorSelect(doctor)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 rounded-full">
                        <Stethoscope className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          Dr. {doctor.firstName} {doctor.lastName}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">{doctor.specialization}</p>
                        <Badge className="bg-green-100 text-green-800 border-green-200 mb-2">
                          {doctor.experience} years exp.
                        </Badge>
                        <div className="text-xs text-gray-500">
                          <p>📧 {doctor.email}</p>
                          <p>📞 {doctor.phone}</p>
                        </div>
                        <div className="mt-3">
                          <div className="text-xs text-blue-600 font-medium">
                            Available slots this week: {mockTimeSlots.filter(slot => slot.doctorId === doctor.id && slot.isAvailable).length}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <Stethoscope className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No doctors found matching your criteria</p>
                <p className="text-sm">Try adjusting your search or filter options</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Time Slot Selection Step */}
      {step === 'slot-selection' && selectedDoctor && (
        <div className="space-y-6">
          {/* Selected Doctor Info */}
          <Card className="shadow-sm border-l-4 border-l-blue-500">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <Stethoscope className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}</h3>
                    <p className="text-sm text-gray-600">{selectedDoctor.specialization}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => setStep('doctor-selection')}>
                  Change Doctor
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Date and Time Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calendar */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-blue-600" />
                  Select Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || date > new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Time Slots */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  Available Times
                </CardTitle>
                <CardDescription>
                  {selectedDate ? format(selectedDate, 'EEEE, MMMM d, yyyy') : 'Select a date to see available times'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedDate && (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {availableTimeSlots.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Clock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                        <p>No available slots for this date</p>
                        <p className="text-sm">Please select a different date</p>
                      </div>
                    ) : (
                      availableTimeSlots.map((slot) => (
                        <Button
                          key={slot.id}
                          variant={selectedTimeSlot?.id === slot.id ? "default" : "outline"}
                          className={cn(
                            "w-full justify-start h-12",
                            selectedTimeSlot?.id === slot.id && "bg-blue-600 hover:bg-blue-700"
                          )}
                          onClick={() => handleTimeSlotSelect(slot)}
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          {slot.startTime} - {slot.endTime}
                        </Button>
                      ))
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Appointment Details Form */}
          {selectedTimeSlot && (
            <Card className="shadow-sm border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-green-600" />
                  Appointment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Visit *</Label>
                  <Input
                    id="reason"
                    placeholder="e.g., Regular checkup, Chest pain, Follow-up..."
                    value={appointmentReason}
                    onChange={(e) => setAppointmentReason(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any additional information you'd like the doctor to know..."
                    value={appointmentNotes}
                    onChange={(e) => setAppointmentNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={handleSubmitRequest}
                    className="btn-gradient flex-1"
                    disabled={!appointmentReason.trim()}
                  >
                    Submit Request
                  </Button>
                  <Button variant="outline" onClick={() => setStep('doctor-selection')}>
                    Start Over
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Confirmation Step */}
      {step === 'confirmation' && selectedDoctor && selectedTimeSlot && (
        <Card className="shadow-sm border-l-4 border-l-green-500">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-800">Request Submitted!</CardTitle>
            <CardDescription className="text-lg">
              Your appointment request has been sent to the doctor for approval
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Appointment Summary */}
            <div className="bg-gray-50 p-6 rounded-lg space-y-4">
              <h3 className="font-semibold text-gray-900 mb-4">Appointment Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-gray-600">Doctor</Label>
                  <p className="font-medium">Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}</p>
                  <p className="text-sm text-gray-600">{selectedDoctor.specialization}</p>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Date & Time</Label>
                  <p className="font-medium">{format(new Date(selectedTimeSlot.date), 'EEEE, MMMM d, yyyy')}</p>
                  <p className="text-sm text-gray-600">{selectedTimeSlot.startTime} - {selectedTimeSlot.endTime}</p>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Reason</Label>
                  <p className="font-medium">{appointmentReason}</p>
                </div>
                <div>
                  <Label className="text-sm text-gray-600">Status</Label>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                    Pending Approval
                  </Badge>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">What happens next?</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• The doctor will review your request within 24 hours</li>
                    <li>• You'll receive a notification once the appointment is approved or if changes are needed</li>
                    <li>• You can check the status in your dashboard under "Appointment Requests"</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={resetBooking} variant="outline" className="flex-1">
                Book Another Appointment
              </Button>
              <Button onClick={onBack} className="btn-gradient flex-1">
                Return to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}