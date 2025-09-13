import { Star, Award, Users, Heart, Zap, Shield, Truck, Quote, User } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import heroEbike from "@/assets/hero-ebike.jpg";
import ebikeCommuter from "@/assets/ebike-commuter.jpg";
import ebikeMountain from "@/assets/ebike-mountain.jpg";

export default function About() {
  const stats = [
    { icon: Users, label: "Happy Customers", value: "2,500+" },
    { icon: Zap, label: "E-Bikes Sold", value: "3,200+" },
    { icon: Award, label: "Years Experience", value: "8+" },
    { icon: Heart, label: "Customer Rating", value: "4.9/5" }
  ];

  const values = [
    {
      icon: Zap,
      title: "Sustainable Future",
      description: "We're committed to promoting eco-friendly transportation that reduces carbon footprint while providing an amazing riding experience."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Every e-bike undergoes rigorous testing and comes with comprehensive warranty coverage for your peace of mind."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Our dedicated team provides personalized service, from helping you choose the perfect e-bike to ongoing support and maintenance."
    },
    {
      icon: Truck,
      title: "Reliable Service",
      description: "From free delivery to professional after-sales service, we ensure your e-bike journey is smooth from day one."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Thompson",
      role: "Daily Commuter",
      content: "Switching to KK E-Bikes changed my daily routine completely. My commute is now the best part of my day! The Urban Commuter Pro is absolutely perfect.",
      rating: 5,
      image: ebikeCommuter,
      location: "Cape Town"
    },
    {
      name: "Michael Chen",
      role: "Weekend Explorer",
      content: "The Mountain Explorer X1 has taken me on incredible adventures. The battery life is phenomenal and the build quality is outstanding. Highly recommend!",
      rating: 5,
      image: ebikeMountain,
      location: "Johannesburg"
    },
    {
      name: "Emma Rodriguez",
      role: "Fitness Enthusiast",
      content: "I love how the e-bike assists my fitness journey. I can go further, explore more, and still get a great workout. The customer service was exceptional too!",
      rating: 5,
      image: heroEbike,
      location: "Durban"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-br from-background to-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Badge className="bg-primary text-primary-foreground">
                  Established 2016
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground">
                  About <span className="text-primary">KK E-Bikes</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We're passionate about revolutionizing transportation through sustainable, 
                  high-quality electric bikes. Our mission is to make eco-friendly mobility 
                  accessible, enjoyable, and reliable for everyone.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <Link to="/products">
                      <Zap className="mr-2 h-5 w-5" />
                      Shop E-Bikes
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/contact">
                      Visit Our Store
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                  <img
                    src={heroEbike}
                    alt="KK E-Bikes Store"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Stats Card */}
                <Card className="absolute -bottom-6 -left-6 bg-background/95 backdrop-blur-sm border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Award className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">8+ Years</div>
                        <div className="text-sm text-muted-foreground">Leading SA E-Bikes</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-3">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Owner/Founder Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                  Meet Our Founder
                </h2>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">Kwame Kofi (KK)</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    With over 8 years of experience in sustainable transportation, KK founded 
                    E-Bikes with a vision to make electric mobility accessible to all South Africans. 
                    His passion for innovation and environmental sustainability drives our commitment 
                    to providing high-quality, reliable e-bikes.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    "I believe that every person deserves access to clean, efficient transportation 
                    that doesn't compromise on performance or style. That's why we carefully select 
                    each e-bike in our collection and provide comprehensive support to every customer."
                  </p>
                  <div className="flex items-center space-x-4 pt-4">
                    <Badge variant="outline">Mechanical Engineer</Badge>
                    <Badge variant="outline">Sustainability Advocate</Badge>
                    <Badge variant="outline">E-Bike Enthusiast</Badge>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
                  {/* Placeholder for owner's photo - using a bike image for now */}
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-32 h-32 bg-primary/20 rounded-full mx-auto flex items-center justify-center">
                        <User className="h-16 w-16 text-primary" />
                      </div>
                      <div className="text-muted-foreground">
                        <div className="font-semibold">Kwame Kofi (KK)</div>
                        <div className="text-sm">Founder & CEO</div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Quote Card */}
                <Card className="absolute -bottom-6 -right-6 bg-background/95 backdrop-blur-sm border-border/50 max-w-xs">
                  <CardContent className="p-4">
                    <Quote className="h-6 w-6 text-primary mb-2" />
                    <p className="text-sm text-muted-foreground italic">
                      "Every e-bike we sell is a step towards a cleaner, greener future for South Africa."
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                What We Stand For
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our core values guide everything we do, from product selection to customer service.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="text-center space-y-4 p-6 border-border/50 hover:shadow-lg transition-shadow">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Testimonials */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                Happy Customers
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Don't just take our word for it. Here's what our customers have to say about their e-bike experience.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="space-y-6 p-6 border-border/50 hover:shadow-lg transition-shadow">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-background">
          <div className="container mx-auto max-w-4xl text-center space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Ready to Join Our E-Bike Community?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of transportation with our premium e-bikes. 
              Whether you're commuting, exploring, or staying fit, we have the perfect ride for you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/products">
                  <Zap className="mr-2 h-5 w-5" />
                  Browse E-Bikes
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">
                  Visit Our Store
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}