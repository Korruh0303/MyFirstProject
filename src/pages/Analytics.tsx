import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Fish, 
  TrendingUp, 
  Users, 
  MapPin, 
  Calendar,
  DollarSign,
  Target,
  Award
} from "lucide-react";

const Analytics = () => {
  // Mock analytics data for Lake Tanganyika aquaculture
  const productionData = [
    { region: "Kigoma Rural", farms: 12, production: 850, growth: "+15%" },
    { region: "Ujiji", farms: 8, production: 620, growth: "+22%" },
    { region: "Kasoge", farms: 6, production: 480, growth: "+8%" },
    { region: "Gombe", farms: 10, production: 720, growth: "+18%" },
    { region: "Kalilani", farms: 7, production: 560, growth: "+12%" },
    { region: "Kibirizi", farms: 5, production: 390, growth: "+5%" }
  ];

  const speciesData = [
    { species: "Nile Tilapia", farms: 35, percentage: 72.9, avgYield: 125 },
    { species: "African Catfish", farms: 8, percentage: 16.7, avgYield: 98 },
    { species: "Lake Tanganyika Sardine", farms: 5, percentage: 10.4, avgYield: 85 }
  ];

  const monthlyTrends = [
    { month: "Jan 2024", production: 2850, revenue: 14250000 },
    { month: "Feb 2024", production: 3120, revenue: 15600000 },
    { month: "Mar 2024", production: 3450, revenue: 17250000 },
    { month: "Apr 2024", production: 3780, revenue: 18900000 },
    { month: "May 2024", production: 4100, revenue: 20500000 },
    { month: "Jun 2024", production: 4320, revenue: 21600000 }
  ];

  const getTrendColor = (growth: string) => {
    const value = parseFloat(growth.replace('%', ''));
    return value >= 15 ? 'success' : value >= 10 ? 'warning' : 'destructive';
  };

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
            <TrendingUp className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">National Analytics</h1>
            <p className="text-muted-foreground">Lake Tanganyika Aquaculture Performance Dashboard</p>
          </div>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-card to-muted/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Fish className="h-5 w-5 text-primary" />
              Total Production
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">4,320 MT</div>
            <p className="text-sm text-success flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />
              +18% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <DollarSign className="h-5 w-5 text-accent" />
              Revenue Generated
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">TSh 21.6B</div>
            <p className="text-sm text-success flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />
              +15% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Users className="h-5 w-5 text-secondary-foreground" />
              Active Farmers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">48</div>
            <p className="text-sm text-muted-foreground mt-1">
              Across 6 regions
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card to-muted/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Target className="h-5 w-5 text-warning" />
              Avg. Productivity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">112 kg/cage</div>
            <p className="text-sm text-success flex items-center gap-1 mt-1">
              <Award className="h-3 w-3" />
              Above regional average
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="regional" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="regional">Regional Performance</TabsTrigger>
          <TabsTrigger value="species">Species Distribution</TabsTrigger>
          <TabsTrigger value="trends">Monthly Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="regional" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Production by Region
              </CardTitle>
              <CardDescription>
                Performance metrics across Lake Tanganyika regions in Tanzania
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {productionData.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-muted/30 to-muted/10 border border-muted">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{region.region}</p>
                        <p className="text-sm text-muted-foreground">{region.farms} active farms</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{region.production} MT</p>
                        <Badge variant={getTrendColor(region.growth) as any} className="text-xs">
                          {region.growth}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="species" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Fish className="h-5 w-5" />
                Species Distribution & Performance
              </CardTitle>
              <CardDescription>
                Aquaculture species breakdown and yield analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {speciesData.map((species, index) => (
                  <div key={index} className="p-4 rounded-lg bg-gradient-to-r from-muted/30 to-muted/10 border border-muted">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <Fish className="h-4 w-4 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{species.species}</p>
                          <p className="text-sm text-muted-foreground">{species.farms} farms cultivating</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-sm">
                        {species.percentage}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex-1 bg-muted rounded-full h-2 mr-4">
                        <div 
                          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                          style={{ width: `${species.percentage}%` }}
                        />
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{species.avgYield} kg/cage</p>
                        <p className="text-xs text-muted-foreground">avg. yield</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Monthly Production Trends
              </CardTitle>
              <CardDescription>
                6-month production and revenue tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyTrends.map((month, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-muted/30 to-muted/10 border border-muted">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-success/10 rounded-lg">
                        <Calendar className="h-4 w-4 text-success" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{month.month}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Production</p>
                        <p className="font-semibold text-foreground">{month.production.toLocaleString()} MT</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Revenue</p>
                        <p className="font-semibold text-foreground">TSh {(month.revenue / 1000000).toFixed(1)}M</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;