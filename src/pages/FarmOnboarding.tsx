import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  UserPlus,
  MapPin,
  Fish,
  FileText,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  Building,
  Waves
} from "lucide-react";

const FarmOnboarding = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Farmer Information
    farmerName: "",
    phone: "",
    email: "",
    idNumber: "",
    
    // Farm Information
    farmName: "",
    location: "",
    region: "",
    ward: "",
    gpsCoordinates: "",
    
    // Production Details
    farmSize: "",
    cageTypes: "",
    species: [],
    expectedProduction: "",
    
    // Compliance
    licenseNumber: "",
    environmentalClearance: "",
    landPermit: "",
    businessLicense: ""
  });

  const regions = [
    "Kigoma Rural",
    "Ujiji", 
    "Kasoge",
    "Gombe",
    "Kalilani",
    "Kibirizi"
  ];

  const speciesOptions = [
    "Nile Tilapia",
    "African Catfish", 
    "Lake Tanganyika Sardine",
    "Common Carp"
  ];

  const cageTypeOptions = [
    "Floating Net Cages",
    "Fixed Net Cages",
    "Pond Culture",
    "Raceway Systems"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSpeciesChange = (species: string) => {
    setFormData(prev => ({
      ...prev,
      species: prev.species.includes(species)
        ? prev.species.filter(s => s !== species)
        : [...prev.species, species]
    }));
  };

  const handleSubmit = () => {
    toast({
      title: "Farm Registration Submitted",
      description: "Your application is being reviewed by the aquaculture department.",
    });
    
    // Reset form
    setFormData({
      farmerName: "", phone: "", email: "", idNumber: "",
      farmName: "", location: "", region: "", ward: "", gpsCoordinates: "",
      farmSize: "", cageTypes: "", species: [], expectedProduction: "",
      licenseNumber: "", environmentalClearance: "", landPermit: "", businessLicense: ""
    });
    setCurrentStep(1);
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const isStepComplete = (step: number) => {
    switch(step) {
      case 1:
        return formData.farmerName && formData.phone && formData.idNumber;
      case 2:
        return formData.farmName && formData.location && formData.region;
      case 3:
        return formData.farmSize && formData.cageTypes && formData.species.length > 0;
      case 4:
        return formData.licenseNumber && formData.businessLicense;
      default:
        return false;
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-gradient-to-br from-accent to-primary rounded-xl">
            <UserPlus className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Farm Registration</h1>
            <p className="text-muted-foreground">Register a new aquaculture farm in Lake Tanganyika region</p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                step === currentStep 
                  ? 'bg-primary text-primary-foreground' 
                  : step < currentStep || isStepComplete(step)
                    ? 'bg-success text-success-foreground'
                    : 'bg-muted text-muted-foreground'
              }`}>
                {step < currentStep || isStepComplete(step) ? <CheckCircle className="h-5 w-5" /> : step}
              </div>
              {step < 4 && <div className={`w-full h-1 mx-4 ${step < currentStep ? 'bg-success' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-4 text-center text-sm">
          <span className={currentStep === 1 ? 'text-primary font-medium' : 'text-muted-foreground'}>
            Farmer Info
          </span>
          <span className={currentStep === 2 ? 'text-primary font-medium' : 'text-muted-foreground'}>
            Farm Details
          </span>
          <span className={currentStep === 3 ? 'text-primary font-medium' : 'text-muted-foreground'}>
            Production
          </span>
          <span className={currentStep === 4 ? 'text-primary font-medium' : 'text-muted-foreground'}>
            Compliance
          </span>
        </div>
      </div>

      <Tabs value={currentStep.toString()} className="space-y-6">
        {/* Step 1: Farmer Information */}
        <TabsContent value="1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Farmer Information
              </CardTitle>
              <CardDescription>
                Basic information about the farm owner/operator
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="farmerName">Full Name *</Label>
                  <Input
                    id="farmerName"
                    placeholder="Enter farmer's full name"
                    value={formData.farmerName}
                    onChange={(e) => handleInputChange('farmerName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    placeholder="+255 7XX XXX XXX"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="farmer@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="idNumber">National ID Number *</Label>
                  <Input
                    id="idNumber"
                    placeholder="Enter ID number"
                    value={formData.idNumber}
                    onChange={(e) => handleInputChange('idNumber', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 2: Farm Details */}
        <TabsContent value="2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Farm Location & Details
              </CardTitle>
              <CardDescription>
                Specific information about the farm location and setup
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="farmName">Farm Name *</Label>
                  <Input
                    id="farmName"
                    placeholder="Enter farm name"
                    value={formData.farmName}
                    onChange={(e) => handleInputChange('farmName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="region">Region *</Label>
                  <Select onValueChange={(value) => handleInputChange('region', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      {regions.map((region) => (
                        <SelectItem key={region} value={region}>{region}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ward">Ward</Label>
                  <Input
                    id="ward"
                    placeholder="Enter ward name"
                    value={formData.ward}
                    onChange={(e) => handleInputChange('ward', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gpsCoordinates">GPS Coordinates</Label>
                  <Input
                    id="gpsCoordinates"
                    placeholder="-6.7924, 29.6287"
                    value={formData.gpsCoordinates}
                    onChange={(e) => handleInputChange('gpsCoordinates', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Detailed Location *</Label>
                <Textarea
                  id="location"
                  placeholder="Describe the exact location of the farm..."
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 3: Production Details */}
        <TabsContent value="3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Fish className="h-5 w-5" />
                Production Information
              </CardTitle>
              <CardDescription>
                Details about farm size, species, and expected production
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="farmSize">Farm Size (Number of Cages) *</Label>
                  <Input
                    id="farmSize"
                    type="number"
                    placeholder="Enter number of cages"
                    value={formData.farmSize}
                    onChange={(e) => handleInputChange('farmSize', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cageTypes">Cage Type *</Label>
                  <Select onValueChange={(value) => handleInputChange('cageTypes', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select cage type" />
                    </SelectTrigger>
                    <SelectContent>
                      {cageTypeOptions.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedProduction">Expected Annual Production (MT)</Label>
                  <Input
                    id="expectedProduction"
                    type="number"
                    placeholder="Enter expected production in metric tons"
                    value={formData.expectedProduction}
                    onChange={(e) => handleInputChange('expectedProduction', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Fish Species to be Cultivated *</Label>
                <div className="grid grid-cols-2 gap-2">
                  {speciesOptions.map((species) => (
                    <Button
                      key={species}
                      variant={formData.species.includes(species) ? "default" : "outline"}
                      className="justify-start h-auto p-3"
                      onClick={() => handleSpeciesChange(species)}
                    >
                      <Fish className="h-4 w-4 mr-2" />
                      {species}
                    </Button>
                  ))}
                </div>
                {formData.species.length > 0 && (
                  <div className="flex gap-2 flex-wrap mt-2">
                    {formData.species.map((species) => (
                      <Badge key={species} variant="secondary">
                        {species}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 4: Compliance & Licensing */}
        <TabsContent value="4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Compliance & Licensing
              </CardTitle>
              <CardDescription>
                Required permits and compliance documents
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">Aquaculture License Number *</Label>
                  <Input
                    id="licenseNumber"
                    placeholder="Enter license number"
                    value={formData.licenseNumber}
                    onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessLicense">Business License Number *</Label>
                  <Input
                    id="businessLicense"
                    placeholder="Enter business license number"
                    value={formData.businessLicense}
                    onChange={(e) => handleInputChange('businessLicense', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="environmentalClearance">Environmental Clearance</Label>
                  <Input
                    id="environmentalClearance"
                    placeholder="EIA certificate number"
                    value={formData.environmentalClearance}
                    onChange={(e) => handleInputChange('environmentalClearance', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landPermit">Land Use Permit</Label>
                  <Input
                    id="landPermit"
                    placeholder="Land permit number"
                    value={formData.landPermit}
                    onChange={(e) => handleInputChange('landPermit', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <h4 className="font-medium text-warning-foreground">Required Documentation</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Please ensure you have valid aquaculture and business licenses before submitting. 
                      Environmental clearance may be required for farms with more than 15 cages.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <Button 
          variant="outline" 
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        
        <div className="flex gap-2">
          {currentStep === 4 ? (
            <Button 
              onClick={handleSubmit}
              disabled={!isStepComplete(4)}
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Submit Registration
            </Button>
          ) : (
            <Button 
              onClick={nextStep}
              disabled={!isStepComplete(currentStep)}
            >
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FarmOnboarding;