import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Users, 
  UserPlus, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  Search,
  Settings,
  FileText,
  BarChart3,
  Edit,
  Trash2
} from "lucide-react@0.487.0";
import { mockDoctors, mockPatients } from "../data/mockData";
import { Doctor, Patient } from "../types/patient";

interface AdminPanelProps {
  onAddDoctor?: () => void;
  onEditDoctor?: (doctor: Doctor) => void;
  onAddPatient?: () => void;
  onEditPatient?: (patient: Patient) => void;
}

export function AdminPanel({ onAddDoctor, onEditDoctor, onAddPatient, onEditPatient }: AdminPanelProps = {}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [doctorSearchTerm, setDoctorSearchTerm] = useState('');
  const [patientSearchTerm, setPatientSearchTerm] = useState('');

  const metrics = [
    {
      icon: Users,
      title: "Total Patients",
      value: "1,247",
      change: "+12% this month",
      changeType: "positive"
    },
    {
      icon: UserPlus,
      title: "Active Doctors",
      value: "45",
      change: "+3 new doctors",
      changeType: "positive"
    },
    {
      icon: Calendar,
      title: "Appointments This Month",
      value: "3,567",
      change: "+8% from last month",
      changeType: "positive"
    },
    {
      icon: DollarSign,
      title: "Monthly Revenue",
      value: "$125,840",
      change: "+15% from last month",
      changeType: "positive"
    }
  ];

  const recentActivities = [
    {
      icon: UserPlus,
      type: "new-patient",
      title: "New patient registered:",
      description: "John Smith",
      time: "5 minutes ago",
      color: "bg-blue-500"
    },
    {
      icon: Calendar,
      type: "appointment",
      title: "Appointment scheduled:",
      description: "Mary Johnson with Dr. Wilson",
      time: "15 minutes ago",
      color: "bg-green-500"
    },
    {
      icon: UserPlus,
      type: "doctor",
      title: "New doctor joined:",
      description: "Dr. Emily Johnson - Neurology",
      time: "2 hours ago",
      color: "bg-orange-500"
    }
  ];

  const mockPatients = [
    { id: "PAT001", name: "John Smith", email: "john.smith@email.com", phone: "(555) 123-4567", lastVisit: "Oct 20, 2024", status: "Active" },
    { id: "PAT002", name: "Mary Johnson", email: "mary.j@email.com", phone: "(555) 987-6543", lastVisit: "Oct 18, 2024", status: "Active" }
  ];

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = 
      `${doctor.firstName} ${doctor.lastName}`.toLowerCase().includes(doctorSearchTerm.toLowerCase()) ||
      doctor.email.toLowerCase().includes(doctorSearchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(doctorSearchTerm.toLowerCase());
    
    const matchesDepartment = departmentFilter === 'all' || doctor.department.toLowerCase() === departmentFilter.toLowerCase();
    
    return matchesSearch && matchesDepartment;
  });

  const filteredPatients = mockPatients.filter(patient => {
    const matchesSearch = 
      `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(patientSearchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(patientSearchTerm.toLowerCase()) ||
      patient.phone.toLowerCase().includes(patientSearchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const appointmentStats = [
    { label: "Today", value: 124 },
    { label: "Completed", value: 89 },
    { label: "Pending", value: 35 },
    { label: "Cancelled", value: 5 }
  ];

  const reportTypes = [
    {
      title: "Patient Report",
      description: "Comprehensive patient statistics and demographics",
      icon: Users
    },
    {
      title: "Revenue Report", 
      description: "Monthly and yearly revenue analysis",
      icon: DollarSign
    },
    {
      title: "Doctor Performance",
      description: "Doctor efficiency and patient satisfaction metrics", 
      icon: Activity
    },
    {
      title: "Appointment Analytics",
      description: "Booking patterns and cancellation rates",
      icon: BarChart3
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <Badge className="bg-orange-100 text-orange-800 border-orange-200 mt-2">
            Administrator
          </Badge>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <metric.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <p className={`text-xs font-medium ${metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Dashboard Tabs */}
      <Card className="shadow-lg border-0">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
            <TabsList className="bg-white shadow-sm">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="patients">Patients</TabsTrigger>
              <TabsTrigger value="doctors">Doctors</TabsTrigger>
              <TabsTrigger value="appointments">Appointments</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
          </CardHeader>

          <CardContent className="pt-6">
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-600" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                          <div className={`p-2 ${activity.color} text-white rounded-lg`}>
                            <activity.icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="font-medium">{activity.title}</span> {activity.description}
                            </p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Chart */}
                <Card className="border border-gray-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      Performance Charts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center text-sm font-medium text-gray-600">Monthly Appointments</div>
                      <div className="flex items-end justify-center gap-2 h-32">
                        {[60, 75, 85, 70, 90, 95].map((height, index) => (
                          <div key={index} className="flex flex-col items-center gap-2">
                            <div 
                              className="bg-gradient-to-t from-blue-600 to-purple-600 rounded-t w-8 transition-all hover:from-blue-700 hover:to-purple-700 cursor-pointer"
                              style={{ height: `${height}%` }}
                            ></div>
                            <span className="text-xs text-gray-500">
                              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="patients" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Patient Management</h3>
                <div className="flex gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search patients..." 
                      className="pl-10 w-64"
                      value={patientSearchTerm}
                      onChange={(e) => setPatientSearchTerm(e.target.value)}
                    />
                  </div>
                  <Button 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    onClick={onAddPatient}
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Register New Patient
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Patient ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Date of Birth</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatients.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                          No patients found matching your criteria
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredPatients.map((patient) => (
                        <TableRow key={patient.id}>
                          <TableCell className="font-medium">{patient.id}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{patient.firstName} {patient.lastName}</div>
                              <div className="text-sm text-gray-500">{patient.gender}</div>
                            </div>
                          </TableCell>
                          <TableCell>{patient.email}</TableCell>
                          <TableCell>{patient.phone}</TableCell>
                          <TableCell>
                            {new Date(patient.dateOfBirth).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              patient.status === 'active' ? 'bg-green-100 text-green-800 border-green-200' : 
                              'bg-red-100 text-red-800 border-red-200'
                            }>
                              {patient.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onEditPatient?.(patient)}
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                <Trash2 className="h-3 w-3 mr-1" />
                                Remove
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Patient Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockPatients.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Registered patients
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Patients</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockPatients.filter(p => p.status === 'active').length}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Currently active
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">New This Month</CardTitle>
                    <UserPlus className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockPatients.filter(p => {
                        const created = new Date(p.createdAt);
                        const now = new Date();
                        return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
                      }).length}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      New registrations
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Age</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {Math.round(mockPatients.reduce((acc, p) => {
                        const age = new Date().getFullYear() - new Date(p.dateOfBirth).getFullYear();
                        return acc + age;
                      }, 0) / mockPatients.length)} years
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Average patient age
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="doctors" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Doctor Management</h3>
                <div className="flex gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      placeholder="Search doctors..." 
                      className="pl-10 w-64"
                      value={doctorSearchTerm}
                      onChange={(e) => setDoctorSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="orthopedics">Orthopedics</SelectItem>
                      <SelectItem value="dermatology">Dermatology</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    onClick={onAddDoctor}
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Register New Doctor
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Doctor ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Specialization</TableHead>
                      <TableHead>Experience</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDoctors.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                          No doctors found matching your criteria
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredDoctors.map((doctor) => (
                        <TableRow key={doctor.id}>
                          <TableCell className="font-medium">{doctor.id}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">Dr. {doctor.firstName} {doctor.lastName}</div>
                              <div className="text-sm text-gray-500">{doctor.phone}</div>
                            </div>
                          </TableCell>
                          <TableCell>{doctor.department}</TableCell>
                          <TableCell>{doctor.specialization}</TableCell>
                          <TableCell>{doctor.experience} years</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {doctor.email}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              doctor.status === 'active' ? 'bg-green-100 text-green-800 border-green-200' : 
                              doctor.status === 'inactive' ? 'bg-red-100 text-red-800 border-red-200' :
                              'bg-yellow-100 text-yellow-800 border-yellow-200'
                            }>
                              {doctor.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onEditDoctor?.(doctor)}
                              >
                                <Edit className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                <Trash2 className="h-3 w-3 mr-1" />
                                Remove
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Doctor Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{mockDoctors.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Registered doctors
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Doctors</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {mockDoctors.filter(d => d.status === 'active').length}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Currently active
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Departments</CardTitle>
                    <Settings className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {new Set(mockDoctors.map(d => d.department)).size}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Medical departments
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Experience</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {Math.round(mockDoctors.reduce((acc, d) => acc + d.experience, 0) / mockDoctors.length)} years
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Average experience
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="appointments" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Appointments Overview</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {appointmentStats.map((stat, index) => (
                  <Card key={index} className="border border-gray-200">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reports" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Generate Reports</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reportTypes.map((report, index) => (
                  <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                          <report.icon className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-2">{report.title}</h4>
                          <p className="text-sm text-gray-600 mb-4">{report.description}</p>
                          <Button variant="outline" className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                            <FileText className="h-4 w-4 mr-2" />
                            Generate
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}