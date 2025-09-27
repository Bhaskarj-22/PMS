import { LayoutDashboard, Users, Calendar, LogOut, Activity, FileText, Stethoscope, Shield, UserPlus, BarChart3, Clock } from "lucide-react@0.487.0";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

type View = 'dashboard' | 'patients' | 'appointments' | 'medical-records' | 'doctor-schedule' | 'admin-panel' | 'doctor-form' | 'admin-doctors' | 'admin-patients' | 'admin-appointments' | 'admin-reports' | 'doctor-availability' | 'doctor-patients' | 'doctor-patient-details';

interface AppSidebarProps {
  onViewChange: (view: View) => void;
  currentView: string;
  userType: 'patient' | 'doctor' | 'admin';
  onLogout: () => void;
  onRegisterDoctor?: () => void;
  onRegisterPatient?: () => void;
}

export function AppSidebar({ onViewChange, currentView, userType, onLogout, onRegisterDoctor, onRegisterPatient }: AppSidebarProps) {
  const getMenuItems = () => {
    switch (userType) {
      case 'patient':
        return [
          { title: "Dashboard", icon: LayoutDashboard, view: "dashboard" as const },
          { title: "Appointments", icon: Calendar, view: "appointments" as const },
          { title: "Medical Records", icon: FileText, view: "medical-records" as const },
        ];
      case 'doctor':
        return [
          { title: "Dashboard", icon: LayoutDashboard, view: "dashboard" as const },
          { title: "Appointments", icon: Calendar, view: "appointments" as const },
          { title: "Patients", icon: Users, view: "doctor-patients" as const },
          { title: "Availability", icon: Clock, view: "doctor-availability" as const },
        ];
      case 'admin':
        return [
          { title: "Dashboard", icon: LayoutDashboard, view: "dashboard" as const },
          { title: "Doctors", icon: Stethoscope, view: "admin-doctors" as const },
          { title: "Patients", icon: Users, view: "admin-patients" as const },
          { title: "Appointments", icon: Calendar, view: "admin-appointments" as const },
          { title: "Reports", icon: BarChart3, view: "admin-reports" as const },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  const getUserWelcome = () => {
    switch (userType) {
      case 'patient': return "Welcome, John Doe";
      case 'doctor': return "Welcome, Dr. Sarah Wilson";
      case 'admin': return "Welcome, Admin";
      default: return "Welcome";
    }
  };

  return (
    <Sidebar className="bg-white border-r border-gray-200 shadow-lg">
      <SidebarHeader className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center gap-3 px-4 py-6">
          <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            HealthCare Pro
          </span>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-2">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.view}>
                  <SidebarMenuButton 
                    onClick={() => onViewChange(item.view)}
                    isActive={currentView === item.view || (item.view === 'doctor-patients' && currentView === 'doctor-patient-details')}
                    className={`sidebar-nav-item w-full mx-2 my-1 transition-all duration-200 ${
                      currentView === item.view || (item.view === 'doctor-patients' && currentView === 'doctor-patient-details')
                        ? 'active text-white shadow-lg' 
                        : 'hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span className="font-medium">{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Admin Quick Actions */}
        {userType === 'admin' && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Quick Actions
            </SidebarGroupLabel>
            <SidebarGroupContent className="px-2">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton 
                    onClick={onRegisterPatient}
                    className="sidebar-nav-item w-full mx-2 my-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <Users className="h-4 w-4" />
                    <span className="font-semibold">Register Patient</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton 
                    onClick={onRegisterDoctor}
                    className="sidebar-nav-item w-full mx-2 my-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span className="font-semibold">Register Doctor</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
      
      <SidebarFooter className="border-t border-gray-200 bg-gray-50">
        <div className="px-4 py-3">
          <div className="text-sm font-medium text-gray-700 mb-3">
            {getUserWelcome()}
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton 
                onClick={onLogout}
                className="w-full hover:bg-red-50 hover:text-red-600 rounded-lg text-red-500"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}