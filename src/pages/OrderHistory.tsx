import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Package, 
  Search, 
  Filter, 
  Download, 
  Eye,
  Truck,
  ArrowLeft,
  Calendar,
  CreditCard,
  MoreHorizontal,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
  X
} from "lucide-react";

// Mock order data - in real app, this would come from API
const mockOrders = [
  {
    id: "KK-1734123456",
    date: "2024-12-10",
    status: "delivered",
    total: 2200000,
    items: [
      { 
        id: "1", 
        name: "Urban Commuter Pro", 
        quantity: 1, 
        price: 2200000,
        image: "/src/assets/ebike-commuter.jpg" 
      }
    ],
    trackingNumber: "TN123456789",
    deliveryAddress: "123 Main Street, Cape Town, Western Cape",
    paymentMethod: "Credit Card (****1234)",
    estimatedDelivery: "2024-12-08",
    actualDelivery: "2024-12-07"
  },
  {
    id: "KK-1733123456",
    date: "2024-11-15",
    status: "processing",
    total: 2800000,
    items: [
      { 
        id: "2", 
        name: "Mountain Explorer X", 
        quantity: 1, 
        price: 2800000,
        image: "/src/assets/ebike-mountain.jpg" 
      }
    ],
    trackingNumber: "TN987654321",
    deliveryAddress: "456 Oak Avenue, Johannesburg, Gauteng",
    paymentMethod: "Credit Card (****5678)",
    estimatedDelivery: "2024-11-20"
  },
  {
    id: "KK-1732123456",
    date: "2024-10-20",
    status: "shipped",
    total: 450000,
    items: [
      { 
        id: "3", 
        name: "Premium Helmet", 
        quantity: 1, 
        price: 25000,
        image: "/public/placeholder.svg" 
      },
      { 
        id: "4", 
        name: "LED Light Set", 
        quantity: 1, 
        price: 15000,
        image: "/public/placeholder.svg" 
      },
      { 
        id: "5", 
        name: "Bike Lock Pro", 
        quantity: 1, 
        price: 35000,
        image: "/public/placeholder.svg" 
      }
    ],
    trackingNumber: "TN456789123",
    deliveryAddress: "789 Pine Road, Durban, KwaZulu-Natal",
    paymentMethod: "Credit Card (****9012)",
    estimatedDelivery: "2024-10-25"
  },
  {
    id: "KK-1731123456",
    date: "2024-09-05",
    status: "delivered",
    total: 2500000,
    items: [
      { 
        id: "6", 
        name: "City Cruiser Elite", 
        quantity: 1, 
        price: 2500000,
        image: "/src/assets/hero-ebike.jpg" 
      }
    ],
    trackingNumber: "TN321654987",
    deliveryAddress: "321 Beach Road, Port Elizabeth, Eastern Cape",
    paymentMethod: "Credit Card (****3456)",
    estimatedDelivery: "2024-09-12",
    actualDelivery: "2024-09-10"
  },
  {
    id: "KK-1730123456",
    date: "2024-08-22",
    status: "cancelled",
    total: 1800000,
    items: [
      { 
        id: "7", 
        name: "Urban Lite", 
        quantity: 1, 
        price: 1800000,
        image: "/public/placeholder.svg" 
      }
    ],
    paymentMethod: "Credit Card (****7890)",
    cancellationReason: "Customer requested cancellation"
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
    case "delivered": return <CheckCircle className="h-4 w-4" />;
    case "shipped": return <Truck className="h-4 w-4" />;
    case "processing": return <Clock className="h-4 w-4" />;
    case "cancelled": return <X className="h-4 w-4" />;
    default: return <Package className="h-4 w-4" />;
  }
};

export default function OrderHistory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  // Filter and sort orders
  const filteredOrders = mockOrders
    .filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date-desc": return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "date-asc": return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "total-desc": return b.total - a.total;
        case "total-asc": return a.total - b.total;
        default: return 0;
      }
    });

  const toggleOrderExpansion = (orderId: string) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/dashboard">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </Link>
                </Button>
              </div>
              <h1 className="text-3xl font-bold">Order History</h1>
              <p className="text-muted-foreground">
                Track all your e-bike purchases and deliveries
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Export Orders</span>
                <span className="sm:hidden">Export</span>
              </Button>
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                <RefreshCw className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Refresh</span>
                <span className="sm:hidden">Sync</span>
              </Button>
            </div>
          </div>

          {/* Filters and Search */}
          <Card className="mb-6">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by order number or product name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-40">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full sm:w-40">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date-desc">Latest First</SelectItem>
                      <SelectItem value="date-asc">Oldest First</SelectItem>
                      <SelectItem value="total-desc">Highest Amount</SelectItem>
                      <SelectItem value="total-asc">Lowest Amount</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Orders List */}
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No orders found</h3>
                  <p className="text-muted-foreground mb-6">
                    {searchTerm || statusFilter !== "all" 
                      ? "Try adjusting your search or filter criteria"
                      : "You haven't placed any orders yet"
                    }
                  </p>
                  <Button asChild>
                    <Link to="/products">
                      Browse E-Bikes
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              filteredOrders.map((order) => (
                <Card key={order.id} className="overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-xl font-semibold">{order.id}</h3>
                          <Badge variant="secondary" className={getStatusColor(order.status)}>
                            {getStatusIcon(order.status)}
                            <span className="ml-2 capitalize">{order.status}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>Ordered {new Date(order.date).toLocaleDateString('en-ZA')}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CreditCard className="h-4 w-4" />
                            <span>{order.paymentMethod}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col lg:items-end space-y-2">
                        <p className="text-2xl font-bold">
                          R{(order.total / 100).toLocaleString()}
                        </p>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toggleOrderExpansion(order.id)}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            {expandedOrder === order.id ? "Hide" : "View"} Details
                          </Button>
                          {order.status === "shipped" && (
                            <Button variant="outline" size="sm">
                              <Truck className="mr-2 h-4 w-4" />
                              Track
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  {/* Order Items Preview */}
                  <CardContent className="pt-0">
                    <div className="flex items-center space-x-4 overflow-x-auto pb-2">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-2 min-w-fit">
                          <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Qty: {item.quantity} • R{(item.price / 100).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Expanded Order Details */}
                    {expandedOrder === order.id && (
                      <div className="mt-6 pt-6 border-t space-y-6">
                        <div className="grid lg:grid-cols-2 gap-6">
                          {/* Order Items */}
                          <div>
                            <h4 className="font-semibold mb-3">Order Items</h4>
                            <div className="space-y-3">
                              {order.items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                                  <div className="flex items-center space-x-3">
                                    <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                                      <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div>
                                      <p className="font-medium">{item.name}</p>
                                      <p className="text-sm text-muted-foreground">
                                        Quantity: {item.quantity}
                                      </p>
                                    </div>
                                  </div>
                                  <p className="font-medium">
                                    R{(item.price / 100).toLocaleString()}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Order Information */}
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold mb-3">Order Information</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Order Date:</span>
                                  <span>{new Date(order.date).toLocaleDateString('en-ZA')}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Payment Method:</span>
                                  <span>{order.paymentMethod}</span>
                                </div>
                                {order.trackingNumber && (
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Tracking Number:</span>
                                    <span className="font-mono">{order.trackingNumber}</span>
                                  </div>
                                )}
                                {order.estimatedDelivery && (
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Estimated Delivery:</span>
                                    <span>{new Date(order.estimatedDelivery).toLocaleDateString('en-ZA')}</span>
                                  </div>
                                )}
                                {order.actualDelivery && (
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Delivered On:</span>
                                    <span>{new Date(order.actualDelivery).toLocaleDateString('en-ZA')}</span>
                                  </div>
                                )}
                                {order.cancellationReason && (
                                  <div className="flex justify-between">
                                    <span className="text-muted-foreground">Cancellation Reason:</span>
                                    <span>{order.cancellationReason}</span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {order.deliveryAddress && (
                              <div>
                                <h4 className="font-semibold mb-2">Delivery Address</h4>
                                <p className="text-sm text-muted-foreground">
                                  {order.deliveryAddress}
                                </p>
                              </div>
                            )}

                            {/* Status-specific actions */}
                            <div className="space-y-2">
                              {order.status === "processing" && (
                                <div className="flex items-center space-x-2 text-sm text-yellow-700 dark:text-yellow-400">
                                  <Clock className="h-4 w-4" />
                                  <span>Your order is being prepared for shipment</span>
                                </div>
                              )}
                              {order.status === "shipped" && (
                                <div className="flex items-center space-x-2 text-sm text-blue-700 dark:text-blue-400">
                                  <Truck className="h-4 w-4" />
                                  <span>Your order is on its way</span>
                                </div>
                              )}
                              {order.status === "delivered" && (
                                <div className="flex items-center space-x-2 text-sm text-green-700 dark:text-green-400">
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Your order has been delivered</span>
                                </div>
                              )}
                              {order.status === "cancelled" && (
                                <div className="flex items-center space-x-2 text-sm text-red-700 dark:text-red-400">
                                  <AlertCircle className="h-4 w-4" />
                                  <span>This order was cancelled</span>
                                </div>
                              )}
                            </div>

                            {/* Action buttons */}
                            <div className="space-y-2">
                              <Button variant="outline" size="sm" className="w-full">
                                <Download className="mr-2 h-4 w-4" />
                                Download Invoice
                              </Button>
                              {(order.status === "delivered") && (
                                <Button variant="outline" size="sm" className="w-full">
                                  Leave a Review
                                </Button>
                              )}
                              {(order.status === "processing") && (
                                <Button variant="destructive" size="sm" className="w-full">
                                  Cancel Order
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Pagination placeholder */}
          {filteredOrders.length > 10 && (
            <div className="flex justify-center mt-8">
              <div className="text-sm text-muted-foreground">
                Showing {filteredOrders.length} orders • Load more coming soon
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}