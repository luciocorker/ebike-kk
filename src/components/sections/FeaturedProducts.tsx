import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ebikeCommuter from "@/assets/ebike-commuter.jpg";
import ebikeMountain from "@/assets/ebike-mountain.jpg";
import heroEbike from "@/assets/hero-ebike.jpg";

// Mock data - will be replaced with real data from Supabase
const featuredProducts = [
  {
    id: "1",
    name: "KK Urban Commuter Pro",
    price: 41380,
    originalPrice: 46780,
    image: ebikeCommuter,
    rating: 4.8,
    reviewCount: 342,
    range: 85,
    maxSpeed: 28,
    category: "Commuter",
    isNew: true,
    inStock: true,
  },
  {
    id: "2", 
    name: "KK Mountain Explorer X1",
    price: 62980,
    image: ebikeMountain,
    rating: 4.9,
    reviewCount: 187,
    range: 75,
    maxSpeed: 25,
    category: "Mountain",
    isNew: false,
    inStock: true,
  },
  {
    id: "3",
    name: "KK Elite Performance",
    price: 77380,
    originalPrice: 82780,
    image: heroEbike,
    rating: 4.7,
    reviewCount: 89,
    range: 100,
    maxSpeed: 30,
    category: "Performance",
    isNew: false,
    inStock: false,
  },
];

export const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Featured
            <span className="text-white"> E-Bikes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular electric bikes, engineered for performance and designed for style
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 border-2 border-primary/30 hover:border-primary shadow-lg hover:shadow-xl transition-all duration-300 group"
            asChild
          >
            <Link to="/products">
              View All E-Bikes
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};