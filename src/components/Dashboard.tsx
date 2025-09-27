import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { PatientDashboard } from "./PatientDashboard";
import { DoctorDashboard } from "./DoctorDashboard";
import { Calendar, Users, Clock, TrendingUp, Activity, UserPlus, FileText, Stethoscope } from "lucide-react@0.487.0";
import { dashboardStats, monthlyAppointmentData, appointmentTypeData, mockAppointments } from "../data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  userType?: 'patient' | 'doctor' | 'admin';
  onBookAppointment?: () => void;
}

export function Dashboard({ userType = 'patient', onBookAppointment }: DashboardProps) {
  // For patients, use the dedicated PatientDashboard
  if (userType === 'patient') {
    return <PatientDashboard userType={userType} onBookAppointment={onBookAppointment} />;
  }

  // For doctors, use the dedicated DoctorDashboard
  if (userType === 'doctor') {
    return <DoctorDashboard userType={userType} />;
  }

  // Admin Dashboard
  const todayAppointments = mockAppointments.filter(apt => {
    const today = new Date();
    const aptDate = new Date(apt.date);
    return aptDate.toDateString() === today.toDateString();
  });

  const stats = [
    { icon: Users, title: "Total Patients", value: dashboardStats.totalPatients.toString(), description: `${dashboardStats.activePatients} active` },
    { icon: Calendar, title: "Today's Appointments", value: todayAppointments.length.toString(), description: "Scheduled today" },
    { icon: TrendingUp, title: "Monthly Growth", value: `+${dashboardStats.monthlyGrowth}%`, description: "From last month" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Overview of hospital operations and metrics</p>
        </div>
        <Badge className="bg-orange-100 text-orange-800 border-orange-200">
          Administrator
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <stat.icon className="h-8 w-8 text-blue-600" />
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

      <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          {/* Monthly Appointments Chart */}
          <Card className="col-span-4 shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <CardTitle className="text-gray-900">Monthly Appointments</CardTitle>
              <CardDescription>
                Appointment trends over the past 6 months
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
                Distribution of appointment types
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

        {/* Today's Schedule */}
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-gray-900">
              <Activity className="h-5 w-5 text-blue-600" />
              Today's Schedule
            </CardTitle>
            <CardDescription>
              Appointments scheduled for today
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg font-bold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-blue-600">09:00 AM</div>
                    <div className="text-gray-900">John Smith</div>
                    <Badge variant="outline" className="mt-1">Consultation</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Dr. Sarah Wilson</div>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Scheduled
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-lg font-bold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-green-600">10:30 AM</div>
                    <div className="text-gray-900">Mary Johnson</div>
                    <Badge variant="outline" className="mt-1">Follow-up</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Dr. Michael Johnson</div>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Scheduled
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-600 rounded-lg font-bold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-purple-600">02:00 PM</div>
                    <div className="text-gray-900">David Wilson</div>
                    <Badge variant="outline" className="mt-1">Check-up</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Dr. Emily Brown</div>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Scheduled
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-orange-100 text-orange-600 rounded-lg font-bold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-orange-600">03:30 PM</div>
                    <div className="text-gray-900">Sarah Davis</div>
                    <Badge variant="outline" className="mt-1">Procedure</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Dr. David Miller</div>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Scheduled
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-lg font-bold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-red-600">04:15 PM</div>
                    <div className="text-gray-900">Robert Garcia</div>
                    <Badge variant="outline" className="mt-1">Emergency</Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Dr. Lisa Garcia</div>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                    In Progress
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}