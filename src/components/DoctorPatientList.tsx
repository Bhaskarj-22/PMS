import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search, Users, Activity, Heart, Calendar, Phone, Mail, Eye } from "lucide-react@0.487.0";
import { mockPatients } from "../data/mockData";
import { Patient } from "../types/patient";

interface DoctorPatientListProps {
  onPatientSelect: (patient: Patient) => void;
}

export function DoctorPatientList({ onPatientSelect }: DoctorPatientListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Filter patients that would be assigned to this doctor
  // In a real app, this would filter by doctor ID
  const doctorPatients = mockPatients.filter(patient => patient.status === 'active');

  const filteredPatients = doctorPatients.filter(patient => {
    const matchesSearch = 
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm);
    
    return matchesSearch;
  });

  const calculateAge = (birthDate: Date | string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  const getBloodGroupColor = (bloodGroup: string) => {
    const colors: { [key: string]: string } = {
      'A+': 'bg-red-100 text-red-800 border-red-200',
      'A-': 'bg-red-100 text-red-800 border-red-200',
      'B+': 'bg-blue-100 text-blue-800 border-blue-200',
      'B-': 'bg-blue-100 text-blue-800 border-blue-200',
      'AB+': 'bg-purple-100 text-purple-800 border-purple-200',
      'AB-': 'bg-purple-100 text-purple-800 border-purple-200',
      'O+': 'bg-green-100 text-green-800 border-green-200',
      'O-': 'bg-green-100 text-green-800 border-green-200',
    };
    return colors[bloodGroup] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const criticalPatients = filteredPatients.filter(p => 
    p.medicalHistory.some(condition => 
      condition.toLowerCase().includes('heart') || 
      condition.toLowerCase().includes('diabetes') ||
      condition.toLowerCase().includes('hypertension')
    )
  );



  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Patients</h1>
          <p className="text-gray-600 mt-2">View and manage your assigned patients</p>
        </div>
      </div>



      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="text-gray-900">Patient Directory</CardTitle>
          <CardDescription>
            Click on any patient to view their detailed medical information
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {/* Search */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search patients by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="mt-6">
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Patient</TableHead>
                        <TableHead>Age / Gender</TableHead>
                        <TableHead>Blood Group</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Last Visit</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPatients.map((patient) => (
                        <TableRow key={patient.id} className="hover:bg-gray-50 cursor-pointer">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                {patient.firstName[0]}{patient.lastName[0]}
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">
                                  {patient.firstName} {patient.lastName}
                                </div>
                                <div className="text-sm text-gray-500">ID: {patient.id}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="text-gray-900">{calculateAge(patient.dateOfBirth)} years</div>
                              <div className="text-gray-500 capitalize">{patient.gender}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getBloodGroupColor(patient.bloodGroup || patient.bloodType)}>
                              {patient.bloodGroup || patient.bloodType}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="flex items-center gap-1 text-gray-900">
                                <Phone className="h-3 w-3" />
                                {patient.phone}
                              </div>
                              <div className="flex items-center gap-1 text-gray-500">
                                <Mail className="h-3 w-3" />
                                {patient.email}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-gray-500">
                              {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString() : 'Never'}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onPatientSelect(patient)}
                              className="hover:bg-blue-50 hover:border-blue-200"
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}