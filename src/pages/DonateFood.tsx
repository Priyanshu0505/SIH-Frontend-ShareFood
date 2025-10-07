import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, MapPin, Clock, Users, CheckCircle, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const foodTypes = [
  "Cooked Meals", "Fruits & Vegetables", "Packaged Food", "Dairy Products", 
  "Grains & Cereals", "Bakery Items", "Beverages", "Other"
];

const quantityOptions = [
  "1-5 people", "6-10 people", "11-25 people", "26-50 people", 
  "51-100 people", "100+ people"
];

export default function DonateFood() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    foodName: "",
    foodType: "",
    quantity: "",
    expiry: "",
    location: "",
    description: "",
    contactNumber: "",
    image: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: "Food Donation Posted Successfully! 🎉",
      description: "Our volunteers will contact you within 30 minutes for pickup.",
    });

    setIsSubmitting(false);
    setShowPreview(false);
    
    // Reset form
    setFormData({
      foodName: "",
      foodType: "",
      quantity: "",
      expiry: "",
      location: "",
      description: "",
      contactNumber: "",
      image: null
    });
  };

  const isFormValid = formData.foodName && formData.foodType && formData.quantity && 
                     formData.expiry && formData.location && formData.contactNumber;

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
              Donate Food & Share Hope
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your excess food can become someone's complete meal. Fill in the details below and our volunteers will collect it within 30 minutes.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Card className="card-gradient">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-6 w-6 text-primary" />
                    Food Donation Details
                  </CardTitle>
                  <CardDescription>
                    Please provide accurate information to help us serve better.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSubmit}>
                    {/* Food Name */}
                    <div className="space-y-2">
                      <Label htmlFor="foodName">Food Name *</Label>
                      <Input
                        id="foodName"
                        placeholder="e.g., Vegetable Biryani, Mixed Dal, etc."
                        value={formData.foodName}
                        onChange={(e) => handleInputChange("foodName", e.target.value)}
                        required
                      />
                    </div>

                    {/* Food Type & Quantity */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="foodType">Food Type *</Label>
                        <Select value={formData.foodType} onValueChange={(value) => handleInputChange("foodType", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select food type" />
                          </SelectTrigger>
                          <SelectContent>
                            {foodTypes.map((type) => (
                              <SelectItem key={type} value={type}>{type}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="quantity">Serves *</Label>
                        <Select value={formData.quantity} onValueChange={(value) => handleInputChange("quantity", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Number of people" />
                          </SelectTrigger>
                          <SelectContent>
                            {quantityOptions.map((option) => (
                              <SelectItem key={option} value={option}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Expiry & Contact */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Best Before *</Label>
                        <Input
                          id="expiry"
                          type="datetime-local"
                          value={formData.expiry}
                          onChange={(e) => handleInputChange("expiry", e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contactNumber">Contact Number *</Label>
                        <Input
                          id="contactNumber"
                          placeholder="+91 9876543210"
                          value={formData.contactNumber}
                          onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                      <Label htmlFor="location">Pickup Location *</Label>
                      <Input
                        id="location"
                        placeholder="Full address with area, city, pincode"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        required
                      />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description">Additional Details (Optional)</Label>
                      <Textarea
                        id="description"
                        placeholder="Any special instructions, dietary information, or additional details..."
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        rows={3}
                      />
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-2">
                      <Label htmlFor="image">Food Image (Optional)</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                        <input
                          id="image"
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <label htmlFor="image" className="cursor-pointer">
                          <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            {formData.image ? formData.image.name : 'Click to upload food image'}
                          </p>
                        </label>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowPreview(true)}
                        disabled={!isFormValid}
                        className="flex-1"
                      >
                        Preview
                      </Button>
                      <Button
                        type="submit"
                        disabled={!isFormValid || isSubmitting}
                        className="flex-1 btn-hero"
                      >
                        {isSubmitting ? "Posting..." : "Donate Food"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Preview/Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-6"
            >
              {/* Preview Card */}
              {showPreview && (
                <Card className="card-gradient">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-6 w-6 text-primary" />
                      Food Donation Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold">{formData.foodName}</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{formData.foodType}</Badge>
                        <Badge variant="outline">{formData.quantity}</Badge>
                      </div>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Best before: {formData.expiry ? new Date(formData.expiry).toLocaleString() : "Not specified"}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {formData.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          Contact: {formData.contactNumber}
                        </div>
                      </div>
                      {formData.description && (
                        <p className="text-sm">{formData.description}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Info Cards */}
              <Card className="card-gradient">
                <CardHeader>
                  <CardTitle className="text-primary">How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Fill the form with accurate details",
                    "Our volunteers will contact you in 30 minutes",
                    "Food gets picked up from your location",
                    "Delivered to verified NGOs and those in need"
                  ].map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-sm">{step}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="card-gradient bg-gradient-to-br from-secondary/10 to-secondary/5">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-secondary mb-2">Your Impact Today</h3>
                  <p className="text-2xl font-bold text-secondary">+1 Family Fed</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Every donation counts towards our mission
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}