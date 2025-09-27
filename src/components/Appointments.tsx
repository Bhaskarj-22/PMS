import { useState, useMemo, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Calendar, Plus, Clock, User, Filter } from "lucide-react@0.487.0";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { AppointmentModal } from "./AppointmentModal";
import { mockAppointments, mockPatients, mockDoctors } from "../data/mockData";
import { Appointment } from "../types/patient";

interface AppointmentsProps {
  userType?: 'patient' | 'doctor' | 'admin';
}

export function Appointments({ userType = 'patient' }: AppointmentsProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [appointments, setAppointments] = useState(mockAppointments);
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'upcoming'>('all');

  const dateRanges = useMemo(() => {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
    
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59);

    return { startOfToday, endOfToday, startOfWeek, endOfWeek };
  }, []);

  const getFilteredAppointments = useCallback((filter: 'all' | 'today' | 'week' | 'upcoming') => {
    let dateFilteredAppointments = appointments;

    if (filter === 'today') {
      dateFilteredAppointments = appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= dateRanges.startOfToday && aptDate <= dateRanges.endOfToday;
      });
    } else if (filter === 'week') {
      dateFilteredAppointments = appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= dateRanges.startOfWeek && aptDate <= dateRanges.endOfWeek;
      });
    } else if (filter === 'upcoming') {
      const now = new Date();
      dateFilteredAppointments = appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate > now;
      });
    }

    return dateFilteredAppointments.filter(apt => {
      const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
      const matchesType = typeFilter === 'all' || apt.type === typeFilter;
      const matchesSearch = 
        apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesStatus && matchesType && matchesSearch;
    }).sort((a, b) => {
      const dateA = new Date(`${a.date} ${a.time}`);
      const dateB = new Date(`${b.date} ${b.time}`);
      return dateA.getTime() - dateB.getTime();
    });
  }, [appointments, statusFilter, typeFilter, searchTerm, dateRanges]);

  const allAppointments = useMemo(() => getFilteredAppointments('all'), [getFilteredAppointments]);
  const todayAppointments = useMemo(() => getFilteredAppointments('today'), [getFilteredAppointments]);
  const weekAppointments = useMemo(() => getFilteredAppointments('week'), [getFilteredAppointments]);
  const upcomingAppointments = useMemo(() => getFilteredAppointments('upcoming'), [getFilteredAppointments]);

  const handleStatusChange = useCallback((appointmentId: string, newStatus: 'completed' | 'no-show') => {
    setAppointments(prevAppointments => 
      prevAppointments.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    );
  }, []);

  const getDoctorDepartment = useCallback((doctorName: string) => {
    const doctor = mockDoctors.find(doc => doc.name === doctorName);
    return doctor?.specialization || 'General Medicine';
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'default';
      case 'completed': return 'secondary';
      case 'cancelled': return 'destructive';
      case 'no-show': return 'outline';
      default: return 'default';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'default';
      case 'follow-up': return 'secondary';
      case 'procedure': return 'outline';
      case 'emergency': return 'destructive';
      default: return 'default';
    }
  };

  const renderAppointmentTable = useCallback((appointments: Appointment[]) => (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date & Time</TableHead>
            {userType !== 'patient' && <TableHead>Patient</TableHead>}
            {userType === 'patient' && <TableHead>Doctor</TableHead>}
            <TableHead>Type</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Status</TableHead>
            {userType === 'doctor' && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.length === 0 ? (
            <TableRow>
              <TableCell 
                colSpan={userType === 'doctor' ? 8 : userType === 'patient' ? 7 : 7} 
                className="text-center py-8 text-muted-foreground"
              >
                No appointments found matching your criteria
              </TableCell>
            </TableRow>
          ) : (
            appointments.map((appointment) => (
              <TableRow key={appointment.id} className="hover:bg-accent/50">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">
                      {new Date(appointment.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {appointment.time}
                    </span>
                  </div>
                </TableCell>
                
                {userType !== 'patient' && (
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.patientName}</span>
                    </div>
                  </TableCell>
                )}
                
                {userType === 'patient' && (
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.doctorName}</span>
                    </div>
                  </TableCell>
                )}
                
                <TableCell>
                  <Badge 
                    variant={getTypeColor(appointment.type) as "default" | "secondary" | "destructive" | "outline"}
                    className={
                      appointment.type === 'consultation' ? 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border-blue-200' :
                      appointment.type === 'follow-up' ? 'bg-gradient-to-r from-purple-100 to-violet-100 text-purple-800 border-purple-200' :
                      appointment.type === 'procedure' ? 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border-orange-200' :
                      appointment.type === 'emergency' ? 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border-red-200' :
                      'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border-gray-200'
                    }
                  >
                    {appointment.type}
                  </Badge>
                </TableCell>
                
                <TableCell className="text-sm text-muted-foreground">
                  {getDoctorDepartment(appointment.doctorName)}
                </TableCell>
                
                <TableCell className="text-sm text-muted-foreground">
                  {appointment.duration} min
                </TableCell>
                
                <TableCell>
                  <Badge 
                    variant={getStatusColor(appointment.status) as "default" | "secondary" | "destructive" | "outline"}
                    className={
                      appointment.status === 'scheduled' ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200' :
                      appointment.status === 'completed' ? 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border-blue-200' :
                      appointment.status === 'cancelled' ? 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border-red-200' :
                      'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border-gray-200'
                    }
                  >
                    {appointment.status}
                  </Badge>
                </TableCell>
                
                {userType === 'doctor' && (
                  <TableCell>
                    {appointment.status === 'scheduled' && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusChange(appointment.id, 'completed')}
                          className="bg-green-50 hover:bg-green-100 border-green-200 text-green-700"
                        >
                          Complete
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusChange(appointment.id, 'no-show')}
                          className="bg-orange-50 hover:bg-orange-100 border-orange-200 text-orange-700"
                        >
                          No Show
                        </Button>
                      </div>
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  ), [userType, handleStatusChange, getDoctorDepartment, getStatusColor, getTypeColor]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Appointments</h1>
          <p className="text-muted-foreground">View and filter all appointments</p>
        </div>
        {userType === 'patient' && (
          <Button 
            onClick={() => setIsScheduleModalOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Schedule Appointment
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 items-center flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            
            <Input
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="no-show">No Show</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="follow-up">Follow-up</SelectItem>
                <SelectItem value="procedure">Procedure</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Table with Tabs */}
      <Card>
        <CardContent className="pt-6">
          <Tabs value={dateFilter} onValueChange={(value) => setDateFilter(value as 'all' | 'today' | 'week' | 'upcoming')}>
            <TabsList className="grid w-full max-w-lg grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="today">Today</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-6">
              {renderAppointmentTable(allAppointments)}
            </TabsContent>
            
            <TabsContent value="today" className="mt-6">
              {renderAppointmentTable(todayAppointments)}
            </TabsContent>
            
            <TabsContent value="week" className="mt-6">
              {renderAppointmentTable(weekAppointments)}
            </TabsContent>
            
            <TabsContent value="upcoming" className="mt-6">
              {renderAppointmentTable(upcomingAppointments)}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <AppointmentModal 
        isOpen={isScheduleModalOpen} 
        onClose={() => setIsScheduleModalOpen(false)} 
      />
    </div>
  );
}