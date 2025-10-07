import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Clock, Users, Search, Filter, Phone, Navigation } from "lucide-react";

// Sample food data
const availableFood = [
  {
    id: 1,
    name: "Vegetable Biryani & Dal",
    type: "Cooked Meals",
    quantity: "25 people",
    expiry: "2024-01-15T20:00:00",
    location: "Connaught Place, New Delhi",
    distance: "0.8 km",
    donor: "Rajesh Restaurant",
    contact: "+91 9876543210",
    description: "Fresh biryani with mixed vegetables and dal tadka"
  },
  {
    id: 2,
    name: "Fresh Fruits & Vegetables",
    type: "Fruits & Vegetables",
    quantity: "15 people",
    expiry: "2024-01-16T12:00:00",
    location: "Karol Bagh, New Delhi",
    distance: "1.2 km",
    donor: "Kumar Vegetables",
    contact: "+91 9876543211",
    description: "Mix of seasonal fruits and fresh vegetables"
  },
  {
    id: 3,
    name: "Wedding Food Surplus",
    type: "Cooked Meals",
    quantity: "100+ people",
    expiry: "2024-01-15T23:00:00",
    location: "Nehru Place, New Delhi",
    distance: "2.1 km",
    donor: "Sharma Wedding Hall",
    contact: "+91 9876543212",
    description: "Variety of Indian dishes from wedding ceremony"
  },
  {
    id: 4,
    name: "Packaged Snacks & Beverages",
    type: "Packaged Food",
    quantity: "20 people",
    expiry: "2024-01-20T18:00:00",
    location: "Lajpat Nagar, New Delhi",
    distance: "1.8 km",
    donor: "Office Cafeteria",
    contact: "+91 9876543213",
    description: "Unopened packaged snacks and beverages"
  },
  {
    id: 5,
    name: "Fresh Bakery Items",
    type: "Bakery Items",
    quantity: "12 people",
    expiry: "2024-01-16T08:00:00",
    location: "Khan Market, New Delhi",
    distance: "1.5 km",
    donor: "Sweet Dreams Bakery",
    contact: "+91 9876543214",
    description: "Fresh bread, pastries and cakes"
  }
];

const foodTypes = ["All Types", "Cooked Meals", "Fruits & Vegetables", "Packaged Food", "Bakery Items", "Dairy Products"];
const sortOptions = ["Nearest First", "Expiry Time", "Quantity (High to Low)"];

export default function ReceiveFood() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All Types");
  const [sortBy, setSortBy] = useState("Nearest First");
  const [userLocation, setUserLocation] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");

  const filteredFood = availableFood.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         food.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All Types" || food.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTimeRemaining = (expiry: string) => {
    const now = new Date();
    const expiryDate = new Date(expiry);
    const diff = expiryDate.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours < 0) return "Expired";
    if (hours === 0) return `${minutes}m left`;
    if (hours < 24) return `${hours}h ${minutes}m left`;
    return `${Math.floor(hours / 24)}d left`;
  };

  const getUrgencyColor = (expiry: string) => {
    const now = new Date();
    const expiryDate = new Date(expiry);
    const diff = expiryDate.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 0) return "text-red-600";
    if (hours <= 2) return "text-red-500";
    if (hours <= 6) return "text-orange-500";
    return "text-green-600";
  };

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
              Find Food Near You
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse available food donations in your area. Fresh meals, fruits, and packaged food ready for pickup.
            </p>
          </motion.div>

          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8"
          >
            <Card className="card-gradient">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-4 gap-4">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search food or location..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>

                  {/* Food Type Filter */}
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Food type" />
                    </SelectTrigger>
                    <SelectContent>
                      {foodTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* View Toggle */}
                  <Button
                    variant={viewMode === "map" ? "default" : "outline"}
                    onClick={() => setViewMode(viewMode === "grid" ? "map" : "grid")}
                    className="flex items-center gap-2"
                  >
                    <Navigation className="h-4 w-4" />
                    {viewMode === "grid" ? "Map View" : "Grid View"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-6"
          >
            <p className="text-muted-foreground">
              Found <span className="font-semibold text-primary">{filteredFood.length}</span> food donations near you
            </p>
          </motion.div>

          {/* Food Grid */}
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFood.map((food, index) => (
                <motion.div
                  key={food.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.6 }}
                >
                  <Card className="card-gradient hover:scale-105 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-lg">{food.name}</CardTitle>
                        <Badge variant="secondary">{food.type}</Badge>
                      </div>
                      <CardDescription>{food.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Key Info */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{food.quantity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-primary font-medium">{food.distance}</span>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="text-sm">
                        <p className="text-muted-foreground">{food.location}</p>
                        <p className="font-medium">by {food.donor}</p>
                      </div>

                      {/* Urgency */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className={`text-sm font-medium ${getUrgencyColor(food.expiry)}`}>
                            {getTimeRemaining(food.expiry)}
                          </span>
                        </div>
                        <Badge 
                          variant={getTimeRemaining(food.expiry).includes('h') ? "destructive" : "default"}
                          className="text-xs"
                        >
                          {getTimeRemaining(food.expiry).includes('h') ? "Urgent" : "Available"}
                        </Badge>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-2"
                          onClick={() => window.open(`tel:${food.contact}`)}
                        >
                          <Phone className="h-4 w-4" />
                          Call
                        </Button>
                        <Button
                          size="sm"
                          className="btn-hero flex items-center gap-2"
                        >
                          <Navigation className="h-4 w-4" />
                          Navigate
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            /* Map View Placeholder */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="card-gradient rounded-xl p-12 text-center min-h-[500px] flex items-center justify-center"
            >
              <div>
                <Navigation className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Interactive Map Coming Soon</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  We're working on an interactive map to help you visualize food locations near you. 
                  For now, please use the grid view to browse available donations.
                </p>
                <Button
                  onClick={() => setViewMode("grid")}
                  className="mt-6 btn-hero"
                >
                  Back to Grid View
                </Button>
              </div>
            </motion.div>
          )}

          {/* Emergency Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12"
          >
            <Card className="card-gradient bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-semibold text-red-600 mb-4">
                  Urgent Food Need?
                </h3>
                <p className="text-muted-foreground mb-6">
                  If you're facing an emergency food situation, call our 24/7 helpline for immediate assistance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    className="bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => window.open('tel:1800-123-4567')}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Emergency Helpline: 1800-123-4567
                  </Button>
                  <Button variant="outline">
                    Find Nearest NGO
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}