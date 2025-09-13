import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Battery, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-ebike.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Zap className="h-4 w-4 text-primary" />
                <span className="text-primary font-medium">Premium E-Bikes</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Ride Into The
                <span className="text-white block">
                  Electric Revolution
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Experience premium electric bikes designed for performance, comfort, and style. 
                Transform your daily commute and weekend adventures.
              </p>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <Battery className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">100+ Mile Range</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Fast Charging</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">GPS Tracking</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 border-2 border-primary/30 hover:border-primary shadow-lg hover:shadow-xl transition-all duration-300 group"
                asChild
              >
                <Link to="/products">
                  Shop E-Bikes
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-border bg-background/80 hover:bg-accent hover:border-accent text-foreground hover:text-accent-foreground shadow-md hover:shadow-lg transition-all duration-300"
                asChild
              >
                <Link to="/about">
                  Learn More
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="pt-8 border-t border-border/50">
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Happy Riders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">E-Bike Models</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative animate-float">
            <div className="relative">
              <img
                src={heroImage}
                alt="Premium Electric Bike"
                className="w-full h-auto rounded-2xl shadow-card-shadow"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 p-4 bg-card rounded-lg shadow-card-shadow border border-border/50 animate-glow-pulse">
              <div className="text-sm font-medium text-primary">4.9★ Rating</div>
              <div className="text-xs text-muted-foreground">2,847 Reviews</div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 p-4 bg-card rounded-lg shadow-card-shadow border border-border/50">
              <div className="text-sm font-medium text-success">In Stock</div>
              <div className="text-xs text-muted-foreground">Fast Shipping</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};