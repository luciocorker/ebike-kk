import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, User, Building } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "react-router-dom";
import kkLogo from "@/assets/kklogo.jfif";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Store",
      details: [
        "123 Green Point Drive",
        "Cape Town, Western Cape 8005",
        "South Africa"
      ],
      action: "Get Directions"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "+27 21 123 4567",
        "+27 82 987 6543 (WhatsApp)",
        "Mon-Sat: 8:00 AM - 6:00 PM"
      ],
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "info@kkebikes.co.za",
        "support@kkebikes.co.za",
        "sales@kkebikes.co.za"
      ],
      action: "Send Email"
    }
  ];

  const businessHours = [
    { day: "Monday", hours: "8:00 AM - 6:00 PM" },
    { day: "Tuesday", hours: "8:00 AM - 6:00 PM" },
    { day: "Wednesday", hours: "8:00 AM - 6:00 PM" },
    { day: "Thursday", hours: "8:00 AM - 6:00 PM" },
    { day: "Friday", hours: "8:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 4:00 PM" },
    { day: "Sunday", hours: "Closed" }
  ];

  const inquiryTypes = [
    "General Information",
    "Product Inquiry",
    "Technical Support",
    "Warranty Claims",
    "Parts & Accessories",
    "Test Ride Booking",
    "Bulk Orders",
    "Partnership Opportunities"
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = "Please select an inquiry type";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // TODO: Implement form submission
    setTimeout(() => {
      setIsLoading(false);
      console.log("Contact form submitted:", formData);
      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        inquiryType: ""
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-background to-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-6">
              <Badge className="bg-primary text-primary-foreground">
                Get in Touch
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground">
                Contact <span className="text-primary">KK E-Bikes</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Have questions about our e-bikes? Need technical support? Want to schedule a test ride? 
                We're here to help you find the perfect electric bike solution.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center space-y-4 p-6 border-border/50 hover:shadow-lg transition-shadow">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <info.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-muted-foreground">{detail}</p>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-4">
                    {info.action}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-foreground">Send Us a Message</h2>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours. 
                    For urgent inquiries, please call us directly.
                  </p>
                </div>

                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name and Email Row */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input
                              id="name"
                              type="text"
                              placeholder="Your full name"
                              value={formData.name}
                              onChange={(e) => handleInputChange("name", e.target.value)}
                              className={`pl-10 ${errors.name ? 'border-destructive' : ''}`}
                              required
                            />
                          </div>
                          {errors.name && (
                            <p className="text-xs text-destructive">{errors.name}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input
                              id="email"
                              type="email"
                              placeholder="your.email@example.com"
                              value={formData.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                              className={`pl-10 ${errors.email ? 'border-destructive' : ''}`}
                              required
                            />
                          </div>
                          {errors.email && (
                            <p className="text-xs text-destructive">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      {/* Phone and Inquiry Type Row */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+27 XX XXX XXXX"
                              value={formData.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                              className="pl-10"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="inquiryType">Inquiry Type *</Label>
                          <Select 
                            value={formData.inquiryType} 
                            onValueChange={(value) => handleInputChange("inquiryType", value)}
                          >
                            <SelectTrigger className={errors.inquiryType ? 'border-destructive' : ''}>
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                            <SelectContent>
                              {inquiryTypes.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {errors.inquiryType && (
                            <p className="text-xs text-destructive">{errors.inquiryType}</p>
                          )}
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                          <Input
                            id="subject"
                            type="text"
                            placeholder="Brief description of your inquiry"
                            value={formData.subject}
                            onChange={(e) => handleInputChange("subject", e.target.value)}
                            className={`pl-10 ${errors.subject ? 'border-destructive' : ''}`}
                            required
                          />
                        </div>
                        {errors.subject && (
                          <p className="text-xs text-destructive">{errors.subject}</p>
                        )}
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          placeholder="Please provide details about your inquiry..."
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          className={`min-h-[120px] ${errors.message ? 'border-destructive' : ''}`}
                          required
                        />
                        {errors.message && (
                          <p className="text-xs text-destructive">{errors.message}</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Minimum 10 characters. Current: {formData.message.length}
                        </p>
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                            <span>Sending message...</span>
                          </div>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Store Information */}
              <div className="space-y-8">
                {/* Store Hours */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-primary" />
                      <span>Business Hours</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {businessHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-muted-foreground">{schedule.day}</span>
                        <span className={`font-medium ${
                          schedule.hours === "Closed" ? "text-destructive" : "text-foreground"
                        }`}>
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Store Location */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-primary" />
                      <span>Our Store</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <MapPin className="h-12 w-12 text-primary mx-auto" />
                        <p className="text-muted-foreground">Interactive map coming soon</p>
                        <Button variant="outline" size="sm">
                          View on Google Maps
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">E-Bikes Cape Town</h4>
                      <p className="text-muted-foreground">
                        123 Green Point Drive<br />
                        Cape Town, Western Cape 8005<br />
                        South Africa
                      </p>
                      <div className="flex space-x-2 pt-2">
                        <Button variant="outline" size="sm">
                          Get Directions
                        </Button>
                        <Button variant="outline" size="sm">
                          Street View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link to="/products">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Browse Our E-Bikes
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Phone className="mr-2 h-4 w-4" />
                      Schedule Test Ride
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="mr-2 h-4 w-4" />
                      Request Quote
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link to="/about">
                        <Building className="mr-2 h-4 w-4" />
                        Learn About Us
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center space-y-8">
            <h2 className="text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Do you offer test rides?</h4>
                <p className="text-muted-foreground">
                  Yes! We encourage test rides to help you find the perfect e-bike. 
                  Call us to schedule an appointment.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">What's included in the warranty?</h4>
                <p className="text-muted-foreground">
                  All our e-bikes come with a 2-year comprehensive warranty covering 
                  motor, battery, and frame defects.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Do you provide delivery?</h4>
                <p className="text-muted-foreground">
                  We offer free delivery within Cape Town. Extended delivery areas 
                  are available for a small fee.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground">Can you service other brands?</h4>
                <p className="text-muted-foreground">
                  Yes, our certified technicians can service most e-bike brands. 
                  Contact us for specific compatibility.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}