import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search, Plus, Edit, Trash2, Eye, Stethoscope, Star, Clock, Users } from "lucide-react@0.487.0";
import { Doctor } from "../types/patient";
import { mockDoctors } from "../data/mockData";

interface AdminDoctorsProps {
  onAddDoctor: () => void;
  onEditDoctor: (doctor: Doctor) => void;
}

export function AdminDoctors({ onAddDoctor, onEditDoctor }: AdminDoctorsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [doctors, setDoctors] = useState(mockDoctors);

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'active') return matchesSearch && doctor.status === 'active';
    if (activeTab === 'inactive') return matchesSearch && doctor.status === 'inactive';
    return matchesSearch;
  });

  const handleDeleteDoctor = (doctorId: string) => {
    setDoctors(prev => prev.filter(d => d.id !== doctorId));
  };

  const toggleDoctorStatus = (doctorId: string) => {
    setDoctors(prev => prev.map(d => 
      d.id === doctorId 
        ? { ...d, status: d.status === 'active' ? 'inactive' : 'active' }
        : d
    ));
  };

  const stats = [
    { icon: Stethoscope, title: "Total Doctors", value: doctors.length.toString(), color: "blue" },
    { icon: Users, title: "Active Doctors", value: doctors.filter(d => d.status === 'active').length.toString(), color: "green" },
    { icon: Clock, title: "Avg Experience", value: "8.5 years", color: "purple" },
  ];

  const getSpecialtyBadgeColor = (specialty: string) => {
    const colors: { [key: string]: string } = {
      'Cardiology': 'bg-red-100 text-red-800 border-red-200',
      'Neurology': 'bg-purple-100 text-purple-800 border-purple-200',
      'Orthopedics': 'bg-blue-100 text-blue-800 border-blue-200',
      'Dermatology': 'bg-green-100 text-green-800 border-green-200',
      'Pediatrics': 'bg-pink-100 text-pink-800 border-pink-200',
      'General Medicine': 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colors[specialty] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Doctor Management</h1>
          <p className="text-gray-600 mt-2">Manage doctor profiles and credentials</p>
        </div>
        <Button onClick={onAddDoctor} className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Add Doctor
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
              stat.color === 'blue' ? 'from-blue-500 to-blue-600' :
              stat.color === 'green' ? 'from-green-500 to-green-600' :
              'from-purple-500 to-purple-600'
            }`}></div>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-xl ${
                  stat.color === 'blue' ? 'bg-blue-50' :
                  stat.color === 'green' ? 'bg-green-50' :
                  'bg-purple-50'
                }`}>
                  <stat.icon className={`h-8 w-8 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    'text-purple-600'
                  }`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-gray-900">Doctor Directory</CardTitle>
          <CardDescription>
            Manage all registered doctors and their information
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search doctors by name, specialty, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 max-w-md">
                <TabsTrigger value="all">All ({doctors.length})</TabsTrigger>
                <TabsTrigger value="active">Active ({doctors.filter(d => d.status === 'active').length})</TabsTrigger>
                <TabsTrigger value="inactive">Inactive ({doctors.filter(d => d.status === 'inactive').length})</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6">
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Specialty</TableHead>
                        <TableHead>Experience</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredDoctors.map((doctor) => (
                        <TableRow key={doctor.id} className="hover:bg-gray-50">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                {doctor.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">{doctor.name}</div>
                                <div className="text-sm text-gray-500">ID: {doctor.id}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getSpecialtyBadgeColor(doctor.specialty)}>
                              {doctor.specialty}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="text-gray-900">{doctor.experience} years</span>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              className={doctor.status === 'active' 
                                ? 'bg-green-100 text-green-800 border-green-200' 
                                : 'bg-red-100 text-red-800 border-red-200'}
                            >
                              {doctor.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="text-gray-900">{doctor.email}</div>
                              <div className="text-gray-500">{doctor.phone}</div>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onEditDoctor(doctor)}
                                className="hover:bg-blue-50 hover:border-blue-200"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleDoctorStatus(doctor.id)}
                                className={doctor.status === 'active' 
                                  ? "hover:bg-red-50 hover:border-red-200 hover:text-red-600" 
                                  : "hover:bg-green-50 hover:border-green-200 hover:text-green-600"}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteDoctor(doctor.id)}
                                className="hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}