import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  Package, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Settings, 
  CreditCard,
  Bell,
  Shield,
  Truck,
  Calendar,
  ArrowRight,
  Star,
  Heart,
  Award,
  TrendingUp
} from "lucide-react";

// Mock user data - in real app, this would come from API/auth
const mockUser = {
  id: "1",
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "+27 82 123 4567",
  joinDate: "2024-01-15",
  avatar: "",
  address: {
    street: "123 Main Street",
    city: "Cape Town",
    province: "Western Cape",
    postalCode: "8001",
    country: "South Africa"
  },
  stats: {
    totalOrders: 3,
    totalSpent: 4500000, // R45,000 in cents
    loyaltyPoints: 450,
    favoriteProducts: 5
  }
};

// Mock recent orders
const mockOrders = [
  {
    id: "KK-1734123456",
    date: "2024-12-10",
    status: "delivered",
    total: 2200000,
    items: [
      { name: "Urban Commuter Pro", quantity: 1, image: "/src/assets/ebike-commuter.jpg" }
    ],
    trackingNumber: "TN123456789"
  },
  {
    id: "KK-1733123456",
    date: "2024-11-15",
    status: "processing",
    total: 2800000,
    items: [
      { name: "Mountain Explorer X", quantity: 1, image: "/src/assets/ebike-mountain.jpg" }
    ],
    trackingNumber: "TN987654321"
  },
  {
    id: "KK-1732123456",
    date: "2024-10-20",
    status: "shipped",
    total: 450000,
    items: [
      { name: "Premium Helmet", quantity: 1, image: "/src/assets/placeholder.svg" },
      { name: "LED Light Set", quantity: 1, image: "/src/assets/placeholder.svg" }
    ],
    trackingNumber: "TN456789123"
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
    case "shipped": return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
    case "processing": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
    case "cancelled": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
    default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "delivered": return "✅";
    case "shipped": return "🚚";
    case "processing": return "⏳";
    case "cancelled": return "❌";
    default: return "📦";
  }
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={mockUser.avatar} />
                <AvatarFallback className="text-lg font-semibold">
                  {mockUser.firstName[0]}{mockUser.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">
                  Welcome back, {mockUser.firstName}!
                </h1>
                <p className="text-muted-foreground">
                  Manage your account and track your e-bike journey
                </p>
              </div>
            </div>
            <Button asChild>
              <Link to="/account-settings">
                <Settings className="mr-2 h-4 w-4" />
                Account Settings
              </Link>
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
              <TabsTrigger value="overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
              <TabsTrigger value="orders" className="text-xs sm:text-sm">Orders</TabsTrigger>
              <TabsTrigger value="wishlist" className="text-xs sm:text-sm">Wishlist</TabsTrigger>
              <TabsTrigger value="loyalty" className="text-xs sm:text-sm">Loyalty</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{mockUser.stats.totalOrders}</p>
                        <p className="text-sm text-muted-foreground">Total Orders</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">
                          R{(mockUser.stats.totalSpent / 100).toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">Total Spent</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                        <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{mockUser.stats.loyaltyPoints}</p>
                        <p className="text-sm text-muted-foreground">Loyalty Points</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                        <Heart className="h-5 w-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{mockUser.stats.favoriteProducts}</p>
                        <p className="text-sm text-muted-foreground">Saved Items</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Recent Orders</CardTitle>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/order-history">
                        View All
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockOrders.slice(0, 3).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                            <img
                              src={order.items[0].image}
                              alt={order.items[0].name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">{order.id}</p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.date).toLocaleDateString('en-ZA')}
                            </p>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge variant="secondary" className={getStatusColor(order.status)}>
                            {getStatusIcon(order.status)} {order.status}
                          </Badge>
                          <p className="text-sm font-medium">
                            R{(order.total / 100).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Account Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Account Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {mockUser.firstName} {mockUser.lastName}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{mockUser.email}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{mockUser.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {mockUser.address.city}, {mockUser.address.province}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          Member since {new Date(mockUser.joinDate).toLocaleDateString('en-ZA')}
                        </span>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/account-settings">
                        <Settings className="mr-2 h-4 w-4" />
                        Update Information
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-auto p-4 flex-col space-y-2" asChild>
                      <Link to="/products">
                        <Package className="h-6 w-6" />
                        <span>Browse E-Bikes</span>
                      </Link>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex-col space-y-2" asChild>
                      <Link to="/order-history">
                        <Clock className="h-6 w-6" />
                        <span>Order History</span>
                      </Link>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex-col space-y-2" asChild>
                      <Link to="/contact">
                        <Phone className="h-6 w-6" />
                        <span>Support</span>
                      </Link>
                    </Button>
                    <Button variant="outline" className="h-auto p-4 flex-col space-y-2" asChild>
                      <Link to="/account-settings">
                        <Settings className="h-6 w-6" />
                        <span>Settings</span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Order History</CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/order-history">
                      View Full History
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockOrders.map((order) => (
                      <div key={order.id} className="border rounded-lg p-6">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                              <h3 className="font-semibold">{order.id}</h3>
                              <Badge variant="secondary" className={getStatusColor(order.status)}>
                                {getStatusIcon(order.status)} {order.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Ordered on {new Date(order.date).toLocaleDateString('en-ZA')}
                            </p>
                            <p className="text-sm">
                              <strong>Items:</strong> {order.items.map(item => 
                                `${item.name} (x${item.quantity})`
                              ).join(", ")}
                            </p>
                            {order.trackingNumber && (
                              <p className="text-sm">
                                <strong>Tracking:</strong> {order.trackingNumber}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-col lg:items-end space-y-2">
                            <p className="text-xl font-bold">
                              R{(order.total / 100).toLocaleString()}
                            </p>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Package className="mr-2 h-4 w-4" />
                                View Details
                              </Button>
                              {order.status === "shipped" && (
                                <Button variant="outline" size="sm">
                                  <Truck className="mr-2 h-4 w-4" />
                                  Track Package
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Wishlist Tab */}
            <TabsContent value="wishlist" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    <span>Your Wishlist</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
                    <p className="text-muted-foreground mb-6">
                      Start adding e-bikes you love to keep track of them
                    </p>
                    <Button asChild>
                      <Link to="/products">
                        Browse E-Bikes
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Loyalty Tab */}
            <TabsContent value="loyalty" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-yellow-500" />
                    <span>KK Loyalty Program</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                      <Award className="h-12 w-12 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{mockUser.stats.loyaltyPoints} Points</h3>
                      <p className="text-muted-foreground">Silver Member</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Progress to Gold (1,000 points)</span>
                      <span className="text-sm font-medium">
                        {mockUser.stats.loyaltyPoints}/1000
                      </span>
                    </div>
                    <Progress value={(mockUser.stats.loyaltyPoints / 1000) * 100} className="h-2" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4 text-center">
                      <h4 className="font-semibold mb-2">Points Value</h4>
                      <p className="text-2xl font-bold text-green-600">R{mockUser.stats.loyaltyPoints * 0.1}</p>
                      <p className="text-sm text-muted-foreground">Available Credit</p>
                    </div>
                    <div className="border rounded-lg p-4 text-center">
                      <h4 className="font-semibold mb-2">Next Reward</h4>
                      <p className="text-2xl font-bold text-primary">R100</p>
                      <p className="text-sm text-muted-foreground">at 550 points</p>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">How to earn points:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• 1 point per R10 spent</li>
                      <li>• 50 bonus points on your birthday</li>
                      <li>• 100 points for writing a review</li>
                      <li>• 200 points for referring a friend</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}