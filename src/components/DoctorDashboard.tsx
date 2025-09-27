import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DoctorAppointmentManagement } from "./DoctorAppointmentManagement";
import { Calendar, Users, Clock, TrendingUp, Activity, Bell, CheckCircle, Stethoscope } from "lucide-react@0.487.0";
import { dashboardStats, monthlyAppointmentData, appointmentTypeData, mockAppointments } from "../data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DoctorDashboardProps {
  userType: 'doctor';
}

export function DoctorDashboard({ userType }: DoctorDashboardProps) {
  const [currentView, setCurrentView] = useState<'overview' | 'appointments'>('overview');
  
  // Mock doctor data - in real app, this would come from auth context
  const currentDoctor = {
    id: 'DOC001',
    name: 'Dr. Sarah Wilson',
    specialization: 'Cardiology'
  };

  const todayAppointments = mockAppointments.filter(apt => {
    const today = new Date();
    const aptDate = new Date(apt.date);
    return aptDate.toDateString() === today.toDateString();
  });

  const stats = [
    { icon: Users, title: "Today's Patients", value: "8", description: "Scheduled appointments", color: "blue" },
    { icon: Calendar, title: "This Week", value: "24", description: "Total appointments", color: "green" },
    { icon: Clock, title: "Average Time", value: "30min", description: "Per consultation", color: "purple" },
  ];

  if (currentView === 'appointments') {
    return (
      <DoctorAppointmentManagement 
        doctorId={currentDoctor.id} 
        doctorName={currentDoctor.name}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your patients and schedule</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-green-100 text-green-800 border-green-200">
            {currentDoctor.specialization}
          </Badge>
          <Badge className="bg-blue-100 text-blue-800 border-blue-200">
            Doctor
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
              stat.color === 'blue' ? 'from-blue-600 to-blue-400' :
              stat.color === 'green' ? 'from-green-600 to-green-400' :
              stat.color === 'purple' ? 'from-purple-600 to-purple-400' :
              'from-orange-600 to-orange-400'
            }`}></div>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-xl ${
                  stat.color === 'blue' ? 'bg-gradient-to-br from-blue-50 to-blue-100' :
                  stat.color === 'green' ? 'bg-gradient-to-br from-green-50 to-green-100' :
                  stat.color === 'purple' ? 'bg-gradient-to-br from-purple-50 to-purple-100' :
                  'bg-gradient-to-br from-orange-50 to-orange-100'
                }`}>
                  <stat.icon className={`h-8 w-8 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Today's Schedule */}
      <Card className="shadow-sm border-l-4 border-l-green-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-green-600" />
            Today's Schedule
          </CardTitle>
          <CardDescription>
            Your appointments for today
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">09:00 AM</div>
                <div className="text-sm text-gray-600">John Smith</div>
              </div>
              <Badge className="bg-blue-100 text-blue-800 border-blue-200 text-xs">
                Consultation
              </Badge>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-green-100 text-green-600 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">10:30 AM</div>
                <div className="text-sm text-gray-600">Mary Johnson</div>
              </div>
              <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">
                Follow-up
              </Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-purple-100 text-purple-600 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">02:00 PM</div>
                <div className="text-sm text-gray-600">David Wilson</div>
              </div>
              <Badge className="bg-purple-100 text-purple-800 border-purple-200 text-xs">
                Check-up
              </Badge>
            </div>

            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-orange-100 text-orange-600 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">03:30 PM</div>
                <div className="text-sm text-gray-600">Sarah Davis</div>
              </div>
              <Badge className="bg-orange-100 text-orange-800 border-orange-200 text-xs">
                Procedure
              </Badge>
            </div>


          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Monthly Appointments Chart */}
        <Card className="col-span-4 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
            <CardTitle className="text-gray-900">Monthly Appointments</CardTitle>
            <CardDescription>
              Your appointment trends over the past 6 months
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2 pt-6">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={monthlyAppointmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="appointments" fill="url(#gradient)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointment Types */}
        <Card className="col-span-3 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
            <CardTitle className="text-gray-900">Appointment Types</CardTitle>
            <CardDescription>
              Distribution of your appointment types
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={appointmentTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {appointmentTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {appointmentTypeData.map((type, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: type.fill }}
                    />
                    {type.name}
                  </div>
                  <span>{type.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>


    </div>
  );
}