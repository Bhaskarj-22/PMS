import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Calendar, Clock, ChevronLeft, ChevronRight, User, Phone, Settings } from "lucide-react@0.487.0";

export function DoctorSchedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'week' | 'month' | 'day'>('week');

  const mockAppointments = [
    {
      id: '1',
      time: '10:00 AM',
      patient: 'John Smith',
      age: 45,
      phone: '(555) 123-4567',
      reason: 'Chest pain consultation',
      type: 'consultation',
      day: 1, // Monday
      timeSlot: 2 // 10:00 AM slot
    },
    {
      id: '2',
      time: '2:00 PM',
      patient: 'Mary Johnson',
      age: 32,
      phone: '(555) 987-6543',
      reason: 'Follow-up for hypertension',
      type: 'follow-up',
      day: 1, // Monday
      timeSlot: 6 // 2:00 PM slot
    },
    {
      id: '3',
      time: '9:00 AM',
      patient: 'Robert Davis',
      age: 58,
      phone: '(555) 456-7890',
      reason: 'Cardiology consultation',
      type: 'consultation',
      day: 2, // Tuesday
      timeSlot: 1 // 9:00 AM slot
    },
    {
      id: '4',
      time: '1:00 PM',
      patient: 'Lisa Wilson',
      age: 28,
      phone: '(555) 234-5678',
      reason: 'Routine check-up',
      type: 'check-up',
      day: 2, // Tuesday
      timeSlot: 5 // 1:00 PM slot
    }
  ];

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', 
    '4:00 PM', '5:00 PM'
  ];

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const weekDates = ['21', '22', '23', '24', '25'];

  const todayAppointments = mockAppointments.filter(apt => apt.day === 1); // Today is Monday

  const getAppointmentTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-500';
      case 'follow-up': return 'bg-green-500';
      case 'check-up': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Schedule</h1>
          <Badge className="bg-green-100 text-green-800 border-green-200 mt-2">
            Doctor
          </Badge>
        </div>
      </div>

      {/* Schedule Management */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          {/* Calendar Navigation */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="hover:bg-blue-50">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-xl font-bold text-gray-900">October 2024</h2>
              <Button variant="outline" size="sm" className="hover:bg-blue-50">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
              <Button 
                variant={view === 'week' ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => setView('week')}
                className={view === 'week' ? 'bg-white shadow-sm' : ''}
              >
                Week
              </Button>
              <Button 
                variant={view === 'month' ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => setView('month')}
                className={view === 'month' ? 'bg-white shadow-sm' : ''}
              >
                Month
              </Button>
              <Button 
                variant={view === 'day' ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => setView('day')}
                className={view === 'day' ? 'bg-white shadow-sm' : ''}
              >
                Day
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Weekly Schedule View */}
          <div className="flex h-[600px]">
            {/* Time Column */}
            <div className="w-24 bg-gray-50 border-r border-gray-200">
              <div className="h-16 border-b border-gray-200"></div> {/* Header spacer */}
              {timeSlots.map((time, index) => (
                <div key={index} className="h-14 flex items-center justify-center text-xs font-medium text-gray-600 border-b border-gray-100">
                  {time}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="flex-1 flex">
              {weekDays.map((day, dayIndex) => (
                <div key={dayIndex} className="flex-1 border-r border-gray-200 last:border-r-0">
                  {/* Day Header */}
                  <div className="h-16 flex flex-col items-center justify-center bg-gray-50 border-b border-gray-200">
                    <span className="text-xs font-bold text-gray-500 uppercase">{day}</span>
                    <span className="text-lg font-bold text-gray-900">{weekDates[dayIndex]}</span>
                  </div>
                  
                  {/* Day Schedule */}
                  <div className="relative h-[540px]">
                    {timeSlots.map((_, timeIndex) => (
                      <div key={timeIndex} className="h-14 border-b border-gray-100"></div>
                    ))}
                    
                    {/* Appointments */}
                    {mockAppointments
                      .filter(apt => apt.day === dayIndex + 1)
                      .map((appointment) => (
                        <div
                          key={appointment.id}
                          className={`absolute left-1 right-1 ${getAppointmentTypeColor(appointment.type)} text-white rounded-lg p-2 text-xs cursor-pointer hover:shadow-lg transition-shadow`}
                          style={{
                            top: `${(appointment.timeSlot - 1) * 56 + 16}px`,
                            height: '48px'
                          }}
                        >
                          <div className="font-semibold">{appointment.time}</div>
                          <div className="font-medium">{appointment.patient}</div>
                          <div className="text-xs opacity-90">{appointment.type}</div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Availability Settings */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <Settings className="h-5 w-5 text-blue-600" />
              Set Availability
            </CardTitle>
            <CardDescription>Configure your available time slots</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="availableDate">Date</Label>
                  <Input type="date" className="bg-gray-50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slotDuration">Slot Duration</Label>
                  <Select defaultValue="30">
                    <SelectTrigger className="bg-gray-50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input type="time" defaultValue="09:00" className="bg-gray-50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Input type="time" defaultValue="17:00" className="bg-gray-50" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="maxPatients">Max Patients per Slot</Label>
                <Input type="number" defaultValue="1" min="1" max="5" className="bg-gray-50" />
              </div>
              
              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Set Availability
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Today's Appointments */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <Calendar className="h-5 w-5 text-blue-600" />
              Today's Appointments
            </CardTitle>
            <CardDescription>{todayAppointments.length} appointments scheduled for today</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {todayAppointments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No appointments scheduled for today</p>
              </div>
            ) : (
              <div className="space-y-4">
                {todayAppointments.map((appointment) => (
                  <Card key={appointment.id} className="border border-gray-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-lg font-bold">
                            <Clock className="h-6 w-6" />
                          </div>
                          <div>
                            <div className="font-semibold text-lg text-blue-600">{appointment.time}</div>
                            <div className="font-medium text-gray-900">{appointment.patient}</div>
                            <div className="text-sm text-gray-600">Age: {appointment.age}</div>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Phone className="h-3 w-3" />
                              {appointment.phone}
                            </div>
                            <div className="text-sm text-gray-700 mt-1">
                              <strong>Reason:</strong> {appointment.reason}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                            Start Consultation
                          </Button>
                          <Button variant="outline" className="hover:bg-gray-50">
                            Reschedule
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}