import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { 
  ArrowLeft, 
  CreditCard, 
  Truck, 
  Shield, 
  MapPin, 
  User, 
  Mail, 
  Phone,
  Lock,
  CheckCircle
} from "lucide-react";

export default function Checkout() {
  const navigate = useNavigate();
  const { state, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Form state
  const [shippingInfo, setShippingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    country: "South Africa"
  });

  const [billingInfo, setBillingInfo] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    country: "South Africa"
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: ""
  });

  const [deliveryOption, setDeliveryOption] = useState("standard");
  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Calculations
  const subtotal = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const vat = Math.round(subtotal * 0.15); // 15% VAT
  const deliveryFee = deliveryOption === "express" ? 50000 : deliveryOption === "collection" ? 0 : 15000; // Express R500, Standard R150, Collection Free
  const total = subtotal + vat + deliveryFee;

  const deliveryOptions = [
    {
      id: "standard",
      name: "Standard Delivery",
      description: "5-7 business days",
      price: 15000,
      icon: Truck
    },
    {
      id: "express",
      name: "Express Delivery",
      description: "2-3 business days",
      price: 50000,
      icon: Truck
    },
    {
      id: "collection",
      name: "Store Collection",
      description: "Collect from our Cape Town store",
      price: 0,
      icon: MapPin
    }
  ];

  const handleInputChange = (section: string, field: string, value: string) => {
    if (section === "shipping") {
      setShippingInfo(prev => ({ ...prev, [field]: value }));
    } else if (section === "billing") {
      setBillingInfo(prev => ({ ...prev, [field]: value }));
    } else if (section === "payment") {
      setPaymentInfo(prev => ({ ...prev, [field]: value }));
    }
    
    // Clear errors
    if (errors[`${section}.${field}`]) {
      setErrors(prev => ({ ...prev, [`${section}.${field}`]: "" }));
    }
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      // Validate shipping info
      const required = ["firstName", "lastName", "email", "address", "city", "province", "postalCode"];
      required.forEach(field => {
        if (!shippingInfo[field as keyof typeof shippingInfo]?.trim()) {
          newErrors[`shipping.${field}`] = "This field is required";
        }
      });

      // Email validation
      if (shippingInfo.email && !/\S+@\S+\.\S+/.test(shippingInfo.email)) {
        newErrors["shipping.email"] = "Please enter a valid email";
      }
    }

    if (step === 2 && !sameAsBilling) {
      // Validate billing info
      const required = ["firstName", "lastName", "address", "city", "province", "postalCode"];
      required.forEach(field => {
        if (!billingInfo[field as keyof typeof billingInfo]?.trim()) {
          newErrors[`billing.${field}`] = "This field is required";
        }
      });
    }

    if (step === 3) {
      // Validate payment info
      const required = ["cardNumber", "expiryDate", "cvv", "cardholderName"];
      required.forEach(field => {
        if (!paymentInfo[field as keyof typeof paymentInfo]?.trim()) {
          newErrors[`payment.${field}`] = "This field is required";
        }
      });

      if (!agreeToTerms) {
        newErrors["terms"] = "You must agree to the terms and conditions";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handlePlaceOrder = async () => {
    if (!validateStep(3)) return;

    setIsLoading(true);
    
    try {
      // TODO: Implement actual payment processing with Stripe
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear cart and redirect to confirmation
      clearCart();
      navigate("/order-confirmation", { 
        state: { 
          orderNumber: `KK-${Date.now()}`,
          total: total,
          email: shippingInfo.email
        }
      });
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h1 className="text-3xl font-bold">Your cart is empty</h1>
            <p className="text-muted-foreground">Add some e-bikes to your cart before checkout.</p>
            <Button asChild>
              <Link to="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Browse E-Bikes
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-2 sm:space-x-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-2 text-sm sm:text-base ${
                  step <= currentStep 
                    ? 'bg-primary text-primary-foreground border-primary' 
                    : 'border-muted-foreground text-muted-foreground'
                }`}>
                  {step < currentStep ? (
                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                  ) : (
                    step
                  )}
                </div>
                {step < 3 && (
                  <div className={`w-8 sm:w-16 h-0.5 mx-1 sm:mx-2 ${
                    step < currentStep ? 'bg-primary' : 'bg-muted-foreground'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm text-muted-foreground">
                {currentStep === 1 && "Shipping Information"}
                {currentStep === 2 && "Billing & Delivery"}
                {currentStep === 3 && "Payment & Review"}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid xl:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {/* Step 1: Shipping Information */}
            {currentStep === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-primary" />
                    <span>Shipping Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={shippingInfo.firstName}
                        onChange={(e) => handleInputChange("shipping", "firstName", e.target.value)}
                        className={errors["shipping.firstName"] ? "border-destructive" : ""}
                      />
                      {errors["shipping.firstName"] && (
                        <p className="text-xs text-destructive">{errors["shipping.firstName"]}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={shippingInfo.lastName}
                        onChange={(e) => handleInputChange("shipping", "lastName", e.target.value)}
                        className={errors["shipping.lastName"] ? "border-destructive" : ""}
                      />
                      {errors["shipping.lastName"] && (
                        <p className="text-xs text-destructive">{errors["shipping.lastName"]}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={shippingInfo.email}
                        onChange={(e) => handleInputChange("shipping", "email", e.target.value)}
                        className={errors["shipping.email"] ? "border-destructive" : ""}
                      />
                      {errors["shipping.email"] && (
                        <p className="text-xs text-destructive">{errors["shipping.email"]}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={shippingInfo.phone}
                        onChange={(e) => handleInputChange("shipping", "phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      value={shippingInfo.address}
                      onChange={(e) => handleInputChange("shipping", "address", e.target.value)}
                      className={errors["shipping.address"] ? "border-destructive" : ""}
                    />
                    {errors["shipping.address"] && (
                      <p className="text-xs text-destructive">{errors["shipping.address"]}</p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={shippingInfo.city}
                        onChange={(e) => handleInputChange("shipping", "city", e.target.value)}
                        className={errors["shipping.city"] ? "border-destructive" : ""}
                      />
                      {errors["shipping.city"] && (
                        <p className="text-xs text-destructive">{errors["shipping.city"]}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="province">Province *</Label>
                      <Select onValueChange={(value) => handleInputChange("shipping", "province", value)}>
                        <SelectTrigger className={errors["shipping.province"] ? "border-destructive" : ""}>
                          <SelectValue placeholder="Select province" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="western-cape">Western Cape</SelectItem>
                          <SelectItem value="gauteng">Gauteng</SelectItem>
                          <SelectItem value="kwazulu-natal">KwaZulu-Natal</SelectItem>
                          <SelectItem value="eastern-cape">Eastern Cape</SelectItem>
                          <SelectItem value="free-state">Free State</SelectItem>
                          <SelectItem value="limpopo">Limpopo</SelectItem>
                          <SelectItem value="mpumalanga">Mpumalanga</SelectItem>
                          <SelectItem value="north-west">North West</SelectItem>
                          <SelectItem value="northern-cape">Northern Cape</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors["shipping.province"] && (
                        <p className="text-xs text-destructive">{errors["shipping.province"]}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        value={shippingInfo.postalCode}
                        onChange={(e) => handleInputChange("shipping", "postalCode", e.target.value)}
                        className={errors["shipping.postalCode"] ? "border-destructive" : ""}
                      />
                      {errors["shipping.postalCode"] && (
                        <p className="text-xs text-destructive">{errors["shipping.postalCode"]}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-end gap-3 pt-4">
                    <Button onClick={handleNext} size="lg" className="w-full sm:w-auto">
                      Continue to Delivery Options
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 2: Billing & Delivery */}
            {currentStep === 2 && (
              <div className="space-y-6">
                {/* Delivery Options */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Truck className="h-5 w-5 text-primary" />
                      <span>Delivery Options</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {deliveryOptions.map((option) => (
                      <div
                        key={option.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          deliveryOption === option.id 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setDeliveryOption(option.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <option.icon className="h-5 w-5 text-primary" />
                            <div>
                              <h4 className="font-medium">{option.name}</h4>
                              <p className="text-sm text-muted-foreground">{option.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">
                              {option.price === 0 ? "Free" : `R${(option.price / 100).toLocaleString()}`}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Billing Address */}
                <Card>
                  <CardHeader>
                    <CardTitle>Billing Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sameAsBilling"
                        checked={sameAsBilling}
                        onCheckedChange={(checked) => setSameAsBilling(checked === true)}
                      />
                      <Label htmlFor="sameAsBilling">Same as shipping address</Label>
                    </div>

                    {!sameAsBilling && (
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>First Name *</Label>
                            <Input
                              value={billingInfo.firstName}
                              onChange={(e) => handleInputChange("billing", "firstName", e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Last Name *</Label>
                            <Input
                              value={billingInfo.lastName}
                              onChange={(e) => handleInputChange("billing", "lastName", e.target.value)}
                            />
                          </div>
                        </div>
                        {/* Add more billing fields as needed */}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <div className="flex flex-col sm:flex-row sm:justify-between gap-3 pt-4">
                  <Button variant="outline" onClick={handleBack} className="w-full sm:w-auto">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button onClick={handleNext} size="lg" className="w-full sm:w-auto">
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <span>Payment Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="cardholderName">Cardholder Name *</Label>
                    <Input
                      id="cardholderName"
                      value={paymentInfo.cardholderName}
                      onChange={(e) => handleInputChange("payment", "cardholderName", e.target.value)}
                      className={errors["payment.cardholderName"] ? "border-destructive" : ""}
                    />
                    {errors["payment.cardholderName"] && (
                      <p className="text-xs text-destructive">{errors["payment.cardholderName"]}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number *</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={paymentInfo.cardNumber}
                      onChange={(e) => handleInputChange("payment", "cardNumber", e.target.value)}
                      className={errors["payment.cardNumber"] ? "border-destructive" : ""}
                    />
                    {errors["payment.cardNumber"] && (
                      <p className="text-xs text-destructive">{errors["payment.cardNumber"]}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Expiry Date *</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        value={paymentInfo.expiryDate}
                        onChange={(e) => handleInputChange("payment", "expiryDate", e.target.value)}
                        className={errors["payment.expiryDate"] ? "border-destructive" : ""}
                      />
                      {errors["payment.expiryDate"] && (
                        <p className="text-xs text-destructive">{errors["payment.expiryDate"]}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV *</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={paymentInfo.cvv}
                        onChange={(e) => handleInputChange("payment", "cvv", e.target.value)}
                        className={errors["payment.cvv"] ? "border-destructive" : ""}
                      />
                      {errors["payment.cvv"] && (
                        <p className="text-xs text-destructive">{errors["payment.cvv"]}</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      <span>Your payment information is secure and encrypted</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="agreeToTerms"
                        checked={agreeToTerms}
                        onCheckedChange={(checked) => setAgreeToTerms(checked === true)}
                        className={errors["terms"] ? "border-destructive" : ""}
                      />
                      <div className="grid gap-1.5 leading-none">
                        <Label htmlFor="agreeToTerms" className="text-sm cursor-pointer">
                          I agree to the{" "}
                          <Link to="/terms" className="text-primary hover:underline">
                            Terms of Service
                          </Link>{" "}
                          and{" "}
                          <Link to="/privacy" className="text-primary hover:underline">
                            Privacy Policy
                          </Link>
                        </Label>
                      </div>
                    </div>
                    {errors["terms"] && (
                      <p className="text-xs text-destructive ml-6">{errors["terms"]}</p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-between gap-3 pt-4">
                    <Button variant="outline" onClick={handleBack} className="w-full sm:w-auto">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button 
                      onClick={handlePlaceOrder} 
                      size="lg"
                      disabled={isLoading}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                        </div>
                      ) : (
                        <>
                          <Lock className="mr-2 h-4 w-4" />
                          <span className="hidden sm:inline">Place Order - </span>R{(total / 100).toLocaleString()}
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-3">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <div className="text-sm font-medium">
                        R{((item.price * item.quantity) / 100).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Pricing Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>R{(subtotal / 100).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>VAT (15%)</span>
                    <span>R{(vat / 100).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>
                      {deliveryOptions.find(opt => opt.id === deliveryOption)?.name}
                    </span>
                    <span>
                      {deliveryFee === 0 ? "Free" : `R${(deliveryFee / 100).toLocaleString()}`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total</span>
                    <span>R{(total / 100).toLocaleString()}</span>
                  </div>
                </div>

                {/* Security Badges */}
                <div className="pt-4 space-y-2">
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Shield className="h-3 w-3" />
                    <span>SSL Secure Checkout</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <CheckCircle className="h-3 w-3" />
                    <span>2-Year Warranty Included</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs text-muted-foreground space-y-2">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-3 w-3" />
                    <span>+27 21 123 4567</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-3 w-3" />
                    <span>support@kkebikes.co.za</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to="/contact">
                    Contact Support
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}