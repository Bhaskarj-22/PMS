import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Download, TrendingUp, Users, Calendar, DollarSign, BarChart3, PieChart, FileText, Filter } from "lucide-react@0.487.0";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { monthlyAppointmentData, appointmentTypeData, mockAppointments, mockPatients, mockDoctors } from "../data/mockData";

export function AdminReports() {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [activeTab, setActiveTab] = useState('overview');

  // Sample data for different chart types
  const patientGrowthData = [
    { month: 'Jan', patients: 150, newPatients: 25 },
    { month: 'Feb', patients: 175, newPatients: 30 },
    { month: 'Mar', patients: 205, newPatients: 35 },
    { month: 'Apr', patients: 240, newPatients: 40 },
    { month: 'May', patients: 275, newPatients: 35 },
    { month: 'Jun', patients: 310, newPatients: 45 },
  ];

  const doctorPerformanceData = mockDoctors.map(doctor => ({
    name: doctor.name,
    appointments: Math.floor(Math.random() * 50) + 20,
    rating: doctor.rating,
    specialty: doctor.specialty,
  }));

  const revenueData = [
    { month: 'Jan', revenue: 45000, expenses: 32000 },
    { month: 'Feb', revenue: 52000, expenses: 34000 },
    { month: 'Mar', revenue: 48000, expenses: 36000 },
    { month: 'Apr', revenue: 61000, expenses: 38000 },
    { month: 'May', revenue: 55000, expenses: 35000 },
    { month: 'Jun', revenue: 67000, expenses: 40000 },
  ];

  const specialtyDistribution = [
    { name: 'Cardiology', value: 25, fill: '#3b82f6' },
    { name: 'Neurology', value: 20, fill: '#8b5cf6' },
    { name: 'Orthopedics', value: 18, fill: '#10b981' },
    { name: 'Dermatology', value: 15, fill: '#f59e0b' },
    { name: 'Pediatrics', value: 12, fill: '#ef4444' },
    { name: 'Others', value: 10, fill: '#6b7280' },
  ];

  const stats = [
    { icon: Users, title: "Total Patients", value: mockPatients.length.toString(), change: "+12%", color: "blue" },
    { icon: Calendar, title: "Total Appointments", value: mockAppointments.length.toString(), change: "+8%", color: "green" },
    { icon: TrendingUp, title: "Growth Rate", value: "15.2%", change: "+3%", color: "orange" },
  ];

  const handleExport = (type: string) => {
    // In a real app, this would generate and download the report
    console.log(`Exporting ${type} report...`);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-2">Comprehensive insights and analytics dashboard</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExport('pdf')}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
              stat.color === 'blue' ? 'from-blue-500 to-blue-600' :
              stat.color === 'green' ? 'from-green-500 to-green-600' :
              stat.color === 'purple' ? 'from-purple-500 to-purple-600' :
              'from-orange-500 to-orange-600'
            }`}></div>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-xl ${
                  stat.color === 'blue' ? 'bg-blue-50' :
                  stat.color === 'green' ? 'bg-green-50' :
                  stat.color === 'purple' ? 'bg-purple-50' :
                  'bg-orange-50'
                }`}>
                  <stat.icon className={`h-8 w-8 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">
                      {stat.change}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 max-w-xl">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="patients">Patients</TabsTrigger>
          <TabsTrigger value="doctors">Doctors</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                <CardTitle className="text-gray-900">Monthly Appointments</CardTitle>
                <CardDescription>Appointment trends over the past 6 months</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyAppointmentData}>
                    <defs>
                      <linearGradient id="appointmentGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="appointments" 
                      stroke="#3b82f6" 
                      fillOpacity={1} 
                      fill="url(#appointmentGradient)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                <CardTitle className="text-gray-900">Appointment Types</CardTitle>
                <CardDescription>Distribution of appointment types</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={appointmentTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {appointmentTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="patients" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                <CardTitle className="text-gray-900">Patient Growth</CardTitle>
                <CardDescription>Patient registration trends</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={patientGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6' }} />
                    <Line type="monotone" dataKey="newPatients" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                <CardTitle className="text-gray-900">Specialty Distribution</CardTitle>
                <CardDescription>Patient distribution by specialty</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={specialtyDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label
                    >
                      {specialtyDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="doctors" className="mt-6">
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
              <CardTitle className="text-gray-900">Doctor Performance</CardTitle>
              <CardDescription>Appointments handled by each doctor</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={doctorPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="appointments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>


      </Tabs>

      {/* Export Options */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-gray-900">Export Reports</CardTitle>
          <CardDescription>Download detailed reports in various formats</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <Button 
              variant="outline" 
              onClick={() => handleExport('pdf')}
              className="flex items-center gap-2 p-6 h-auto hover:bg-blue-50"
            >
              <FileText className="h-8 w-8 text-blue-600" />
              <div className="text-left">
                <div className="font-semibold">PDF Report</div>
                <div className="text-sm text-gray-500">Comprehensive analysis</div>
              </div>
            </Button>
            <Button 
              variant="outline" 
              onClick={() => handleExport('excel')}
              className="flex items-center gap-2 p-6 h-auto hover:bg-green-50"
            >
              <BarChart3 className="h-8 w-8 text-green-600" />
              <div className="text-left">
                <div className="font-semibold">Excel Export</div>
                <div className="text-sm text-gray-500">Raw data tables</div>
              </div>
            </Button>
            <Button 
              variant="outline" 
              onClick={() => handleExport('csv')}
              className="flex items-center gap-2 p-6 h-auto hover:bg-purple-50"
            >
              <Download className="h-8 w-8 text-purple-600" />
              <div className="text-left">
                <div className="font-semibold">CSV Export</div>
                <div className="text-sm text-gray-500">Data for analysis</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}