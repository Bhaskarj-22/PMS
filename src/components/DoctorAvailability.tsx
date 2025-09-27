import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Clock, Calendar, Save, Plus, X, CheckCircle } from "lucide-react@0.487.0";

interface TimeSlot {
  id: string;
  start: string;
  end: string;
  isAvailable: boolean;
}

interface DaySchedule {
  day: string;
  isActive: boolean;
  timeSlots: TimeSlot[];
}

export function DoctorAvailability() {
  const [schedule, setSchedule] = useState<DaySchedule[]>([
    {
      day: 'Monday',
      isActive: true,
      timeSlots: [
        { id: 'mon-1', start: '09:00', end: '12:00', isAvailable: true },
        { id: 'mon-2', start: '14:00', end: '17:00', isAvailable: true },
      ]
    },
    {
      day: 'Tuesday',
      isActive: true,
      timeSlots: [
        { id: 'tue-1', start: '09:00', end: '12:00', isAvailable: true },
        { id: 'tue-2', start: '14:00', end: '17:00', isAvailable: true },
      ]
    },
    {
      day: 'Wednesday',
      isActive: true,
      timeSlots: [
        { id: 'wed-1', start: '09:00', end: '12:00', isAvailable: true },
        { id: 'wed-2', start: '14:00', end: '17:00', isAvailable: true },
      ]
    },
    {
      day: 'Thursday',
      isActive: true,
      timeSlots: [
        { id: 'thu-1', start: '09:00', end: '12:00', isAvailable: true },
        { id: 'thu-2', start: '14:00', end: '17:00', isAvailable: true },
      ]
    },
    {
      day: 'Friday',
      isActive: true,
      timeSlots: [
        { id: 'fri-1', start: '09:00', end: '12:00', isAvailable: true },
        { id: 'fri-2', start: '14:00', end: '17:00', isAvailable: true },
      ]
    },
    {
      day: 'Saturday',
      isActive: false,
      timeSlots: []
    },
    {
      day: 'Sunday',
      isActive: false,
      timeSlots: []
    },
  ]);

  const [savedSuccessfully, setSavedSuccessfully] = useState(false);

  const toggleDayActive = (dayIndex: number) => {
    setSchedule(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { 
            ...day, 
            isActive: !day.isActive,
            timeSlots: !day.isActive ? [] : day.timeSlots
          }
        : day
    ));
  };

  const addTimeSlot = (dayIndex: number) => {
    const newSlot: TimeSlot = {
      id: `${schedule[dayIndex].day.toLowerCase()}-${Date.now()}`,
      start: '09:00',
      end: '10:00',
      isAvailable: true
    };

    setSchedule(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, timeSlots: [...day.timeSlots, newSlot] }
        : day
    ));
  };

  const removeTimeSlot = (dayIndex: number, slotId: string) => {
    setSchedule(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, timeSlots: day.timeSlots.filter(slot => slot.id !== slotId) }
        : day
    ));
  };

  const updateTimeSlot = (dayIndex: number, slotId: string, field: 'start' | 'end', value: string) => {
    setSchedule(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { 
            ...day, 
            timeSlots: day.timeSlots.map(slot => 
              slot.id === slotId ? { ...slot, [field]: value } : slot
            )
          }
        : day
    ));
  };

  const toggleSlotAvailability = (dayIndex: number, slotId: string) => {
    setSchedule(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { 
            ...day, 
            timeSlots: day.timeSlots.map(slot => 
              slot.id === slotId ? { ...slot, isAvailable: !slot.isAvailable } : slot
            )
          }
        : day
    ));
  };

  const saveSchedule = () => {
    // In a real app, this would save to the backend
    console.log('Saving schedule:', schedule);
    setSavedSuccessfully(true);
    setTimeout(() => setSavedSuccessfully(false), 3000);
  };

  const timeOptions = [];
  for (let hour = 6; hour < 22; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      timeOptions.push(time);
    }
  }

  const getTotalHours = () => {
    return schedule.reduce((total, day) => {
      if (!day.isActive) return total;
      return total + day.timeSlots.reduce((dayTotal, slot) => {
        if (!slot.isAvailable) return dayTotal;
        const start = new Date(`2000-01-01 ${slot.start}`);
        const end = new Date(`2000-01-01 ${slot.end}`);
        return dayTotal + (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      }, 0);
    }, 0);
  };

  const getActiveDays = () => {
    return schedule.filter(day => day.isActive).length;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Availability Management</h1>
          <p className="text-gray-600 mt-2">Set your weekly schedule and availability</p>
        </div>
        <Button 
          onClick={saveSchedule}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg"
        >
          {savedSuccessfully ? (
            <>
              <CheckCircle className="h-4 w-4 mr-2" />
              Saved!
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Schedule
            </>
          )}
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-blue-50 rounded-xl">
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Active Days</p>
                <p className="text-2xl font-bold text-gray-900">{getActiveDays()}/7</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-600"></div>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-green-50 rounded-xl">
                <Clock className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Weekly Hours</p>
                <p className="text-2xl font-bold text-gray-900">{getTotalHours().toFixed(1)}h</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-purple-50 rounded-xl">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Daily Hours</p>
                <p className="text-2xl font-bold text-gray-900">
                  {getActiveDays() > 0 ? (getTotalHours() / getActiveDays()).toFixed(1) : '0'}h
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Schedule */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-gray-900">Weekly Schedule</CardTitle>
          <CardDescription>
            Configure your availability for each day of the week
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {schedule.map((day, dayIndex) => (
              <div key={day.day} className="border rounded-lg p-6 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <h3 className="text-lg font-semibold text-gray-900">{day.day}</h3>
                    <Badge 
                      className={day.isActive 
                        ? 'bg-green-100 text-green-800 border-green-200' 
                        : 'bg-gray-100 text-gray-800 border-gray-200'}
                    >
                      {day.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    {day.isActive && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addTimeSlot(dayIndex)}
                        className="hover:bg-blue-50 hover:border-blue-200"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Time Slot
                      </Button>
                    )}
                    <Switch
                      checked={day.isActive}
                      onCheckedChange={() => toggleDayActive(dayIndex)}
                    />
                  </div>
                </div>

                {day.isActive && (
                  <div className="space-y-3">
                    {day.timeSlots.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No time slots configured</p>
                        <p className="text-sm">Click "Add Time Slot" to start</p>
                      </div>
                    ) : (
                      day.timeSlots.map((slot) => (
                        <div key={slot.id} className="flex items-center gap-4 p-4 bg-white rounded-lg border">
                          <div className="flex items-center gap-2">
                            <Select
                              value={slot.start}
                              onValueChange={(value) => updateTimeSlot(dayIndex, slot.id, 'start', value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {timeOptions.map(time => (
                                  <SelectItem key={time} value={time}>{time}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <span className="text-gray-500">to</span>
                            <Select
                              value={slot.end}
                              onValueChange={(value) => updateTimeSlot(dayIndex, slot.id, 'end', value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {timeOptions.map(time => (
                                  <SelectItem key={time} value={time}>{time}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={slot.isAvailable}
                              onCheckedChange={() => toggleSlotAvailability(dayIndex, slot.id)}
                            />
                            <span className="text-sm text-gray-600">
                              {slot.isAvailable ? 'Available' : 'Unavailable'}
                            </span>
                          </div>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeTimeSlot(dayIndex, slot.id)}
                            className="ml-auto hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}