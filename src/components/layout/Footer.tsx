import { Link } from "react-router-dom";
import { Zap, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import kkLogo from "@/assets/kklogo.jfif";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="py-12 border-b border-border">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay in the Electric Loop</h3>
              <p className="text-muted-foreground">
                Get the latest updates on new e-bike models, exclusive offers, and riding tips.
              </p>
            </div>
            <div className="flex gap-4">
              <Input 
                placeholder="Enter your email" 
                className="bg-background"
              />
              <Button className="bg-gradient-primary hover:shadow-electric transition-all">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src={kkLogo} 
                alt="KK Logo" 
                className="h-8 w-8 rounded-lg object-cover"
              />
              <span className="text-2xl font-bold text-white">
                E-Bikes
              </span>
            </Link>
            <p className="text-muted-foreground">
              Leading the electric revolution with premium e-bikes designed for the modern rider. 
              Experience the future of transportation today.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-accent/50 border border-transparent hover:border-border">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-accent/50 border border-transparent hover:border-border">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-accent/50 border border-transparent hover:border-border">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary hover:bg-accent/50 border border-transparent hover:border-border">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-3">
              <Link to="/products" className="block text-muted-foreground hover:text-primary transition-colors">
                All E-Bikes
              </Link>
              <Link to="/commuter" className="block text-muted-foreground hover:text-primary transition-colors">
                Commuter Bikes
              </Link>
              <Link to="/mountain" className="block text-muted-foreground hover:text-primary transition-colors">
                Mountain Bikes
              </Link>
              <Link to="/accessories" className="block text-muted-foreground hover:text-primary transition-colors">
                Accessories
              </Link>
              <Link to="/financing" className="block text-muted-foreground hover:text-primary transition-colors">
                Financing
              </Link>
            </nav>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <nav className="space-y-3">
              <Link to="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link to="/help" className="block text-muted-foreground hover:text-primary transition-colors">
                Help Center
              </Link>
              <Link to="/warranty" className="block text-muted-foreground hover:text-primary transition-colors">
                Warranty
              </Link>
              <Link to="/returns" className="block text-muted-foreground hover:text-primary transition-colors">
                Returns & Exchanges
              </Link>
              <Link to="/shipping" className="block text-muted-foreground hover:text-primary transition-colors">
                Shipping Info
              </Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">support@kkebikes.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">1-800-KKEBIKES</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span className="text-muted-foreground">
                  123 Electric Ave<br />
                  San Francisco, CA 94105
                </span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
              <h5 className="font-medium mb-2">Business Hours</h5>
              <p className="text-sm text-muted-foreground">
                Mon - Fri: 9am - 6pm PST<br />
                Sat - Sun: 10am - 4pm PST
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <span>© 2024 KK E-Bikes. All rights reserved.</span>
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookies" className="hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Powered by clean energy ⚡</span>
          </div>
        </div>
      </div>
    </footer>
  );
};