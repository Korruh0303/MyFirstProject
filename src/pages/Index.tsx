import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Fish, 
  Database, 
  Users, 
  BarChart3, 
  FileText, 
  TrendingUp,
  MapPin,
  Activity,
  Plus
} from "lucide-react";

const Index = () => {
  const stats = [
    {
      title: "Total Farms",
      value: "1,247",
      change: "+12%",
      icon: Database,
      color: "text-primary"
    },
    {
      title: "Active Farmers",
      value: "1,089",
      change: "+8%",
      icon: Users,
      color: "text-success"
    },
    {
      title: "Fish Production",
      value: "45.2T",
      change: "+15%",
      icon: Fish,
      color: "text-accent"
    },
    {
      title: "Revenue Generated",
      value: "TSh 892M",
      change: "+22%",
      icon: TrendingUp,
      color: "text-warning"
    }
  ];

  const quickActions = [
    {
      title: "Farm Registry",
      description: "View and manage registered farms",
      icon: Database,
      path: "/farm-registry",
      color: "bg-primary"
    },
    {
      title: "Farmer Management",
      description: "Manage farmer profiles and data",
      icon: Users,
      path: "/farmers",
      color: "bg-success"
    },
    {
      title: "Production Reports",
      description: "Generate production reports",
      icon: FileText,
      path: "/reports",
      color: "bg-accent"
    },
    {
      title: "Analytics Dashboard",
      description: "View detailed analytics and insights",
      icon: BarChart3,
      path: "/analytics",
      color: "bg-warning"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-secondary/20">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary via-primary/90 to-accent p-8 text-primary-foreground">
        <div className="container mx-auto">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold mb-4">
              Aquaculture Management System
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-6">
              Comprehensive tracking and management of aquaculture farms around Lake Tanganyika, Tanzania. 
              Monitor production, manage farmers, and generate insights for sustainable aquaculture development.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground">
                <Link to="/farm-registry" className="flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  View Farm Registry
                </Link>
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link to="/farm-onboarding" className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Register New Farm
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-gradient-to-br from-card via-card to-muted/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className={`h-8 w-8 ${stat.color}`} />
                    <span className="text-sm font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                      {stat.change}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-card-foreground">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-card-foreground">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link to="/farm-registry">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-card to-muted/30 border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Database className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">All Farms Registry</h3>
                  <p className="text-sm text-muted-foreground">Complete list of registered farms with advanced filtering</p>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/analytics">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-card to-muted/30 border-accent/20">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <BarChart3 className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">National Analytics</h3>
                  <p className="text-sm text-muted-foreground">Productivity trends and production statistics</p>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/farm-onboarding">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-card to-muted/30 border-success/20">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mb-4">
                    <Plus className="h-6 w-6 text-success" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Farm Onboarding</h3>
                  <p className="text-sm text-muted-foreground">Register new aquaculture farms in the system</p>
                </CardContent>
              </Card>
            </Link>
            
            <Card className="hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-card to-muted/30 border-warning/20">
              <CardContent className="p-6 text-center">
                <div className="mx-auto w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-warning" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Compliance Reports</h3>
                <p className="text-sm text-muted-foreground">License tracking and regulatory compliance</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-card via-card to-muted/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Recent Farm Registrations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Maendeleo Farm", farmer: "John Mwakipesile", location: "Ujiji", time: "2 hours ago" },
                  { name: "Vijana Fish Farm", farmer: "Shadrack Tweve", location: "Kipiri", time: "5 hours ago" },
                  { name: "Mapinduzi Farm", farmer: "James Mollel", location: "Kigoma Mjini", time: "1 day ago" },
                ].map((farm, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                    <div>
                      <p className="font-medium text-card-foreground">{farm.name}</p>
                      <p className="text-sm text-muted-foreground">{farm.farmer} • {farm.location}</p>
                    </div>
                    <div className="text-xs text-muted-foreground">{farm.time}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-card via-card to-muted/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent" />
                Geographic Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { District: "Kigoma Ujiji District", farms: 89, percentage: 15 },
                  { District: "Kasulu District", farms: 156, percentage: 26 },
                  { District: "Uvinza District", farms: 67, percentage: 11 },
                  { District: "Buhigwe District", farms: 134, percentage: 22 },
                  { District: "Other districts", farms: 801, percentage: 26 },
                ].map((region, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-card-foreground">{region.District}</span>
                      <span className="text-muted-foreground">{region.farms} farms</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${region.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
