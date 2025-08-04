import { 
  LayoutDashboard, 
  Mail, 
  Car, 
  Users, 
  CreditCard, 
  Receipt, 
  BarChart3, 
  Settings, 
  LogOut 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const Sidebar = ({ activeItem, onItemClick }: SidebarProps) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "mailbox", label: "Mailbox", icon: Mail },
    { id: "vehicles", label: "Vehicles", icon: Car },
    { id: "drivers", label: "Drivers", icon: Users },
    { id: "accounts", label: "Accounts", icon: CreditCard },
    { id: "billing", label: "Billing & Invoices", icon: Receipt },
    { id: "reports", label: "Reports", icon: BarChart3 },
  ];

  const bottomItems = [
    { id: "settings", label: "Settings", icon: Settings },
    { id: "logout", label: "Log Out", icon: LogOut },
  ];

  return (
    <div className="w-64 bg-sidebar-bg text-sidebar-text h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-text/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sidebar-text rounded-lg flex items-center justify-center">
            <Car className="w-5 h-5 text-sidebar-bg" />
          </div>
          <h1 className="text-xl font-bold">Blink Ride</h1>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="w-8 h-8 bg-sidebar-text/20 rounded-full flex items-center justify-center text-sm font-medium">
            JG
          </div>
          <span className="text-sm text-sidebar-text-muted">Junior Garcia</span>
        </div>
      </div>

      {/* Main Menu */}
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeItem === item.id;
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`w-full justify-start gap-3 h-10 px-3 text-sm font-medium ${
                  isActive 
                    ? "bg-sidebar-active text-sidebar-text" 
                    : "text-sidebar-text-muted hover:bg-sidebar-text/10 hover:text-sidebar-text"
                }`}
                onClick={() => onItemClick(item.id)}
              >
                <IconComponent className="w-4 h-4" />
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Menu */}
      <div className="border-t border-sidebar-text/20 py-4">
        <nav className="space-y-1 px-3">
          {bottomItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeItem === item.id;
            return (
              <Button
                key={item.id}
                variant="ghost"
                className={`w-full justify-start gap-3 h-10 px-3 text-sm font-medium ${
                  isActive 
                    ? "bg-sidebar-active text-sidebar-text" 
                    : "text-sidebar-text-muted hover:bg-sidebar-text/10 hover:text-sidebar-text"
                }`}
                onClick={() => onItemClick(item.id)}
              >
                <IconComponent className="w-4 h-4" />
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;