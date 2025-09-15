import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  MapPin, 
  Phone, 
  Mail, 
  Fish, 
  Calendar,
  Eye,
  Edit,
  Trash2,
  Plus,
  Building,
  Users,
  Award,
  AlertCircle
} from "lucide-react";

// Mock data for Lake Tanganyika aquaculture farms in Tanzania
const mockFarms = [
  {
    id: 1,
    farmerName: "Amani Mwalimu",
    phone: "+255 754 123 456",
    email: "amani.mwalimu@gmail.com",
    farmName: "Tanganyika Tilapia Cooperative",
    farmSize: 18,
    species: ["Nile Tilapia", "Lake Tanganyika Sardine"],
    location: "Kigoma Rural, Kigoma Region",
    status: "Active",
    registrationDate: "2024-01-12"
  },
  {
    id: 2,
    farmerName: "Fatuma Kassim",
    phone: "+255 765 234 567",
    email: "",
    farmName: "Ujiji Fish Farm",
    farmSize: 10,
    species: ["Nile Tilapia"],
    location: "Ujiji, Kigoma Region",
    status: "Active",
    registrationDate: "2024-02-18"
  },
  {
    id: 3,
    farmerName: "Hassan Mwanga",
    phone: "+255 776 345 678",
    email: "hassan.mwanga@fishtz.co.tz",
    farmName: "Mahale Aquaculture Center",
    farmSize: 22,
    species: ["Nile Tilapia", "African Catfish"],
    location: "Kasoge, Kigoma Region",
    status: "Pending",
    registrationDate: "2024-03-05"
  },
  {
    id: 4,
    farmerName: "Salma Bakari",
    phone: "+255 787 456 789",
    email: "salma.bakari@yahoo.com",
    farmName: "Gombe Stream Fish Farm",
    farmSize: 14,
    species: ["Nile Tilapia", "Lake Tanganyika Sardine"],
    location: "Gombe, Kigoma Region",
    status: "Active",
    registrationDate: "2024-01-28"
  },
  {
    id: 5,
    farmerName: "Juma Ramadhani",
    phone: "+255 798 567 890",
    email: "juma.ramadhani@tanganyika-fish.tz",
    farmName: "Kalilani Cage Farm",
    farmSize: 16,
    species: ["Nile Tilapia", "African Catfish"],
    location: "Kalilani, Kigoma Region",
    status: "Active",
    registrationDate: "2024-02-14"
  },
  {
    id: 6,
    farmerName: "Mwajuma Said",
    phone: "+255 689 678 901",
    email: "",
    farmName: "Kibirizi Community Farm",
    farmSize: 8,
    species: ["Nile Tilapia"],
    location: "Kibirizi, Kigoma Region",
    status: "Pending",
    registrationDate: "2024-03-20"
  }
];

const FarmRegistry = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterRegion, setFilterRegion] = useState("all");
  const [filterCompliance, setFilterCompliance] = useState("all");

  // Add compliance status to farms
  const farmsWithCompliance = mockFarms.map(farm => ({
    ...farm,
    compliance: Math.random() > 0.3 ? "Compliant" : "Pending",
    licenseExpiry: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  }));

  const filteredFarms = farmsWithCompliance.filter(farm => {
    const matchesSearch = farm.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         farm.farmName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         farm.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || farm.status.toLowerCase() === filterStatus.toLowerCase();
    const matchesRegion = filterRegion === "all" || farm.location.includes(filterRegion);
    const matchesCompliance = filterCompliance === "all" || farm.compliance.toLowerCase() === filterCompliance.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesRegion && matchesCompliance;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'inactive': return 'bg-muted text-muted-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-secondary/20">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary via-primary/90 to-accent p-6 text-primary-foreground">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Farm Registry</h1>
              <p className="text-primary-foreground/80">Manage and monitor registered aquaculture farms</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{mockFarms.length}</div>
                <div className="text-sm text-primary-foreground/80">Total Farms</div>
              </div>
              <Button variant="secondary" className="gap-2">
                <Plus className="h-4 w-4" />
                Register New Farm
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Filters and Search */}
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search farms, farmers, or locations..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Select onValueChange={setFilterStatus} defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={setFilterRegion} defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="Kigoma Rural">Kigoma Rural</SelectItem>
                  <SelectItem value="Ujiji">Ujiji</SelectItem>
                  <SelectItem value="Kasoge">Kasoge</SelectItem>
                  <SelectItem value="Gombe">Gombe</SelectItem>
                  <SelectItem value="Kalilani">Kalilani</SelectItem>
                  <SelectItem value="Kibirizi">Kibirizi</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={setFilterCompliance} defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Compliance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Compliance</SelectItem>
                  <SelectItem value="compliant">Compliant</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex border border-border rounded-md overflow-hidden">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-none"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-card to-muted/30 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Farms</p>
                  <p className="text-2xl font-bold text-success">
                    {mockFarms.filter(f => f.status === 'Active').length}
                  </p>
                </div>
                <Fish className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-card to-muted/30 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Cages</p>
                  <p className="text-2xl font-bold text-primary">
                    {mockFarms.reduce((acc, farm) => acc + farm.farmSize, 0)}
                  </p>
                </div>
                <Grid3X3 className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-card to-muted/30 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Registered Farmers</p>
                  <p className="text-2xl font-bold text-accent">{mockFarms.length}</p>
                </div>
                <Users className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-card to-muted/30 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Review</p>
                  <p className="text-2xl font-bold text-warning">
                    {mockFarms.filter(f => f.status === 'Pending').length}
                  </p>
                </div>
                <Filter className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Farm Cards */}
        <div className={viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
          : "space-y-4"
        }>
          {filteredFarms.map((farm) => (
            <Card key={farm.id} className="bg-gradient-to-br from-card via-card to-muted/20 shadow-lg hover:shadow-xl transition-all duration-300 border-0">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-card-foreground">{farm.farmName}</h3>
                    <p className="text-muted-foreground font-medium">{farm.farmerName}</p>
                  </div>
                  <Badge className={getStatusColor(farm.status)}>
                    {farm.status}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{farm.phone}</span>
                  </div>
                  
                  {farm.email && (
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-primary" />
                      <span className="truncate">{farm.email}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{farm.location}</span>
                  </div>
                </div>
                
                <div className="bg-secondary/50 rounded-lg p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Farm Size:</span>
                    <span className="font-bold text-primary">{farm.farmSize} cages</span>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium mb-2 block">Species:</span>
                    <div className="flex flex-wrap gap-1">
                      {farm.species.map((species, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {species}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  Registered: {new Date(farm.registrationDate).toLocaleDateString()}
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <Badge 
                    variant={farm.status === "Active" ? "default" : "secondary"}
                    className={getStatusColor(farm.status)}
                  >
                    {farm.status}
                  </Badge>
                  
                  <Badge 
                    variant={farm.compliance === "Compliant" ? "default" : "secondary"}
                    className={farm.compliance === "Compliant" ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"}
                  >
                    <Award className="h-3 w-3 mr-1" />
                    {farm.compliance}
                  </Badge>
                </div>

                <div className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  License expires: {farm.licenseExpiry}
                </div>
                
                <div className="flex justify-end">
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {filteredFarms.length === 0 && (
          <div className="text-center py-12">
            <Fish className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-card-foreground mb-2">No farms found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmRegistry;