import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Fish, 
  BarChart3, 
  FileText, 
  Settings, 
  Users,
  Database,
  Home
} from "lucide-react";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: Home },
    { path: "/farm-registry", label: "Farm Registry", icon: Database },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/farm-onboarding", label: "New Registration", icon: Users },
    { path: "/reports", label: "Reports", icon: FileText },
    { path: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <nav className="bg-gradient-to-r from-primary via-primary/95 to-accent shadow-lg">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Fish className="h-8 w-8 text-primary-foreground" />
            <h1 className="text-xl font-bold text-primary-foreground">
              Government Dashboard
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    size="sm"
                    className={`gap-2 text-primary-foreground hover:text-primary ${
                      isActive ? "bg-primary-foreground/20" : "hover:bg-primary-foreground/10"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;