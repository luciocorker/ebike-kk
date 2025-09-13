import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Download, 
  Mail, 
  Package, 
  Truck,
  Calendar,
  MapPin,
  Phone,
  ArrowRight,
  Home,
  User
} from "lucide-react";

interface OrderState {
  orderNumber: string;
  total: number;
  email: string;
}

export default function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState<OrderState | null>(null);

  useEffect(() => {
    const state = location.state as OrderState;
    if (!state?.orderNumber) {
      // Redirect if no order data
      navigate("/", { replace: true });
      return;
    }
    setOrderData(state);
  }, [location.state, navigate]);

  if (!orderData) {
    return null; // Will redirect
  }

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7); // Add 7 days

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center space-y-6 mb-12">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 sm:h-10 sm:w-10 text-green-600 dark:text-green-400" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-bold">Order Confirmed!</h1>
              <p className="text-lg sm:text-xl text-muted-foreground">
                Thank you for your purchase
              </p>
            </div>

            <div className="bg-muted/30 p-4 sm:p-6 rounded-lg max-w-md mx-auto">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-xl sm:text-2xl font-bold text-primary break-all">{orderData.orderNumber}</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Order Details */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Package className="h-5 w-5 text-primary" />
                    <span>Order Details</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Order Total</span>
                    <span className="text-2xl font-bold">
                      R{(orderData.total / 100).toLocaleString()}
                    </span>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Order Date</span>
                      <span>{new Date().toLocaleDateString('en-ZA')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Payment Method</span>
                      <span>Credit Card (****1234)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Order Status</span>
                      <Badge variant="secondary">Processing</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Truck className="h-5 w-5 text-primary" />
                    <span>Delivery Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Estimated Delivery</p>
                      <p className="text-sm text-muted-foreground">
                        {estimatedDelivery.toLocaleDateString('en-ZA', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Delivery Address</p>
                      <p className="text-sm text-muted-foreground">
                        We'll send tracking details to your email
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      📦 Your e-bike will be carefully packaged and shipped within 1-2 business days. 
                      Assembly instructions and tools are included.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>Order Confirmation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Confirmation email sent to {orderData.email}</span>
                  </div>

                  <div className="space-y-3">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" />
                      Download Receipt
                    </Button>
                    
                    <Button variant="outline" className="w-full">
                      <Mail className="mr-2 h-4 w-4" />
                      Resend Confirmation Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* What's Next & Actions */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>What happens next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        1
                      </div>
                      <div>
                        <p className="font-medium">Order Processing</p>
                        <p className="text-sm text-muted-foreground">
                          We're preparing your e-bike for shipment (1-2 business days)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        2
                      </div>
                      <div>
                        <p className="font-medium">Quality Check & Packaging</p>
                        <p className="text-sm text-muted-foreground">
                          Final inspection and secure packaging for delivery
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        3
                      </div>
                      <div>
                        <p className="font-medium">Shipped & Tracking</p>
                        <p className="text-sm text-muted-foreground">
                          You'll receive tracking information via email
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        4
                      </div>
                      <div>
                        <p className="font-medium">Delivered</p>
                        <p className="text-sm text-muted-foreground">
                          Your e-bike arrives ready to ride!
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account & Support</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full" asChild>
                      <Link to="/dashboard">
                        <User className="mr-2 h-4 w-4" />
                        View Order in Account Dashboard
                      </Link>
                    </Button>

                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/order-history">
                        <Package className="mr-2 h-4 w-4" />
                        View All Orders
                      </Link>
                    </Button>

                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/contact">
                        <Phone className="mr-2 h-4 w-4" />
                        Contact Support
                      </Link>
                    </Button>
                  </div>

                  <Separator />

                  <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">Questions about your order?</p>
                    <div className="flex items-center justify-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Phone className="h-3 w-3" />
                        <span>+27 21 123 4567</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Mail className="h-3 w-3" />
                        <span>support@kkebikes.co.za</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Continue Shopping</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Explore our accessories and gear to enhance your e-bike experience.
                  </p>
                  
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/products">
                        Browse All E-Bikes
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>

                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/">
                        <Home className="mr-2 h-4 w-4" />
                        Back to Home
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <Card>
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold">2-Year Warranty</h3>
                <p className="text-sm text-muted-foreground">
                  Your e-bike is covered by our comprehensive 2-year warranty
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto">
                  <Truck className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold">Free Delivery</h3>
                <p className="text-sm text-muted-foreground">
                  Free delivery on all orders over R15,000
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center space-y-3">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">
                  Get help whenever you need it from our expert team
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}