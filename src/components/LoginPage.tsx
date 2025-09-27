import { useState } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Activity, User, Stethoscope, Shield, Mail, Lock } from "lucide-react@0.487.0";

interface LoginPageProps {
  onLogin: (userType: 'patient' | 'doctor' | 'admin') => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<'patient' | 'doctor' | 'admin'>('patient');
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const roleOptions = [
    {
      key: 'patient',
      label: 'Patient',
      icon: User,
      tooltip: 'Access medical records and book appointments',
      description: 'Patient Portal - View your medical information and appointments'
    },
    {
      key: 'doctor',
      label: 'Doctor',
      icon: Stethoscope,
      tooltip: 'Manage patients and appointments',
      description: 'Medical Professional - Manage patient care and schedules'
    },
    {
      key: 'admin',
      label: 'Admin',
      icon: Shield,
      tooltip: 'System administration and user management',
      description: 'Administrator - Manage doctors, patients, and system settings'
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 p-5 relative overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-blue-800/20 backdrop-blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.3),transparent_50%)]"></div>
      </div>
      
      <Card className="w-full max-w-lg glass-card relative z-10 animate-slide-in">
        <CardHeader className="text-center pb-6">
          {/* Logo and Title */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
              <Activity className="h-10 w-10 text-white" />
            </div>
          </div>
          <CardTitle className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            HealthCare Pro
          </CardTitle>
          <CardDescription className="text-gray-600 font-medium text-lg mt-2">
            Smart Appointment & Patient Management System
          </CardDescription>
          
          {/* Role Selection */}
          <div className="mt-8 animate-fade-in">
            <Label className="text-sm font-medium text-gray-700 mb-4 block">Select Your Role</Label>
            <div className="role-toggle">
              <div className="flex gap-1">
                {roleOptions.map((role) => {
                  const IconComponent = role.icon;
                  return (
                    <button
                      key={role.key}
                      type="button"
                      onClick={() => setSelectedRole(role.key as typeof selectedRole)}
                      className={`role-option flex-1 py-3 px-3 text-xs transition-all tooltip ${
                        selectedRole === role.key ? 'active' : 'text-gray-600 hover:text-gray-800'
                      }`}
                      data-tooltip={role.tooltip}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <IconComponent className={`h-5 w-5 role-icon transition-colors ${
                          selectedRole === role.key ? 'text-white' : 'text-blue-600'
                        }`} />
                        <span className="font-medium">{role.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3 px-2 text-center">
              {roleOptions.find(r => r.key === selectedRole)?.description}
            </p>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="animate-fade-in">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="loginEmail" className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  Email Address
                </Label>
                <Input
                  id="loginEmail"
                  type="email"
                  placeholder="Enter your registered email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  className="bg-gray-50/80 border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 rounded-xl h-12"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="loginPassword" className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-gray-500" />
                  Password
                </Label>
                <Input
                  id="loginPassword"
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className="bg-gray-50/80 border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 rounded-xl h-12"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="btn-gradient w-full h-12 text-white font-medium"
              >
                Sign In as {roleOptions.find(r => r.key === selectedRole)?.label}
              </Button>
              
              <div className="text-center space-y-2">
                <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors block">
                  Forgot your password?
                </a>
                {selectedRole === 'patient' && (
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-700">
                      <strong>New Patient?</strong> Contact your healthcare provider or visit the front desk to get registered by an administrator.
                    </p>
                  </div>
                )}
                {selectedRole === 'doctor' && (
                  <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <p className="text-xs text-green-700">
                      <strong>Doctor Access:</strong> Your account is managed by the system administrator. Contact IT support if you need assistance.
                    </p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}