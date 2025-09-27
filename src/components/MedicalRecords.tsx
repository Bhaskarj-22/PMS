import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Upload, FileText, Search, Download, Share, Eye, Calendar, User } from "lucide-react@0.487.0";

export function MedicalRecords() {
  const [recordType, setRecordType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const mockRecords = [
    {
      id: '1',
      type: 'prescription',
      title: 'Blood Pressure Medication',
      doctor: 'Dr. Sarah Wilson - Cardiology',
      date: '2024-10-20',
      description: 'Prescribed medication for hypertension management',
      file: 'prescription_001.pdf'
    },
    {
      id: '2',
      type: 'test-result',
      title: 'Blood Test Results',
      doctor: 'City Medical Lab',
      date: '2024-10-15',
      description: 'Complete blood count and lipid profile',
      file: 'blood_test_results.pdf'
    },
    {
      id: '3',
      type: 'x-ray',
      title: 'Chest X-Ray',
      doctor: 'Dr. Michael Brown - General Medicine',
      date: '2024-10-10',
      description: 'Routine chest examination',
      file: 'chest_xray_001.jpg'
    },
    {
      id: '4',
      type: 'report',
      title: 'Annual Health Checkup',
      doctor: 'Dr. Emily Johnson - General Medicine',
      date: '2024-09-28',
      description: 'Comprehensive health assessment report',
      file: 'annual_checkup.pdf'
    }
  ];

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'prescription': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'test-result': return 'bg-green-100 text-green-800 border-green-200';
      case 'x-ray': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'report': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRecordTypeIcon = (type: string) => {
    switch (type) {
      case 'prescription': return '💊';
      case 'test-result': return '🧪';
      case 'x-ray': return '🩻';
      case 'report': return '📄';
      default: return '📋';
    }
  };

  const filteredRecords = mockRecords.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || record.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Records</h1>
          <p className="text-gray-600 mt-2">Manage your medical documents and reports</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Upload className="h-4 w-4 mr-2" />
          Upload New Record
        </Button>
      </div>

      {/* Upload Section */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <Upload className="h-5 w-5 text-blue-600" />
            Upload Medical Document
          </CardTitle>
          <CardDescription>Add new medical records to your profile</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="space-y-2">
              <Label htmlFor="recordType">Record Type</Label>
              <Select value={recordType} onValueChange={setRecordType}>
                <SelectTrigger className="bg-gray-50">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prescription">Prescription</SelectItem>
                  <SelectItem value="test-result">Test Result</SelectItem>
                  <SelectItem value="x-ray">X-Ray</SelectItem>
                  <SelectItem value="report">Medical Report</SelectItem>
                  <SelectItem value="insurance">Insurance Document</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="recordDate">Date</Label>
              <Input type="date" className="bg-gray-50" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="doctorName">Doctor/Hospital</Label>
              <Input placeholder="Enter doctor or hospital name" className="bg-gray-50" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="fileUpload">Upload File</Label>
              <div className="relative">
                <Input 
                  type="file" 
                  accept=".pdf,.jpg,.jpeg,.png" 
                  multiple 
                  className="bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea 
                rows={3} 
                placeholder="Add any additional notes..." 
                className="bg-gray-50"
              />
            </div>
            
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Upload className="h-4 w-4 mr-2" />
              Upload Record
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Records List */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2 text-gray-900">
                <FileText className="h-5 w-5 text-blue-600" />
                Your Medical Records
              </CardTitle>
              <CardDescription>{filteredRecords.length} records found</CardDescription>
            </div>
            <div className="flex gap-4">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[180px] bg-white">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="prescription">Prescriptions</SelectItem>
                  <SelectItem value="test-result">Test Results</SelectItem>
                  <SelectItem value="x-ray">X-Rays</SelectItem>
                  <SelectItem value="report">Reports</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-[250px] bg-white"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No medical records found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredRecords.map((record) => (
                <Card key={record.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <Badge className={`text-xs uppercase tracking-wider border ${getRecordTypeColor(record.type)}`}>
                        {getRecordTypeIcon(record.type)} {record.type.replace('-', ' ')}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        {new Date(record.date).toLocaleDateString()}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{record.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-blue-600 mb-2">
                        <User className="h-3 w-3" />
                        {record.doctor}
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2">{record.description}</p>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 hover:bg-green-50 hover:text-green-600 hover:border-green-200">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200">
                        <Share className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}