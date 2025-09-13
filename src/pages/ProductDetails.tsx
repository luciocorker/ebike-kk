import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/contexts/CartContext";
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  ArrowLeft,
  Zap,
  Battery,
  Gauge,
  Weight,
  Settings,
  Shield,
  Award,
  Truck,
  RotateCcw
} from "lucide-react";
import ebikeCommuter from "@/assets/ebike-commuter.jpg";
import ebikeMountain from "@/assets/ebike-mountain.jpg";
import heroEbike from "@/assets/hero-ebike.jpg";

// Enhanced product data with detailed specifications
const allProducts = [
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
    description: "The perfect urban companion for daily commuting. Designed with comfort and efficiency in mind, featuring a powerful motor and long-lasting battery for your daily journeys.",
    specifications: {
      motor: {
        type: "Mid-Drive Brushless",
        power: "750W Peak",
        torque: "80 Nm",
        brand: "Bosch Performance Line"
      },
      battery: {
        capacity: "630Wh",
        type: "Lithium-ion",
        range: "60-85 km",
        chargingTime: "4-6 hours",
        removable: true
      },
      frame: {
        material: "Aluminum Alloy 6061",
        size: "M/L/XL",
        weight: "22.5 kg",
        color: "Matte Black, Silver"
      },
      drivetrain: {
        gears: "Shimano 9-speed",
        chain: "KMC X9",
        cassette: "11-34T",
        derailleur: "Shimano Alivio"
      },
      brakes: {
        type: "Hydraulic Disc Brakes",
        brand: "Tektro HD-E350",
        rotorSize: "180mm front, 160mm rear"
      },
      wheels: {
        size: "28 inch",
        tires: "Schwalbe Energizer Plus",
        rims: "Double Wall Aluminum"
      },
      features: [
        "Integrated LED lighting system",
        "LCD display with USB charging",
        "Kickstand included",
        "Rear cargo rack compatible",
        "Anti-theft alarm system",
        "Smartphone app connectivity"
      ]
    }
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
    description: "Built for adventure and off-road exploration. This mountain e-bike combines rugged durability with cutting-edge electric assistance for conquering any trail.",
    specifications: {
      motor: {
        type: "Mid-Drive Brushless",
        power: "1000W Peak",
        torque: "120 Nm",
        brand: "Bafang M620"
      },
      battery: {
        capacity: "840Wh",
        type: "Lithium-ion",
        range: "50-75 km",
        chargingTime: "5-7 hours",
        removable: true
      },
      frame: {
        material: "Carbon Fiber",
        size: "S/M/L/XL",
        weight: "24.8 kg",
        color: "Matte Black, Forest Green"
      },
      drivetrain: {
        gears: "SRAM Eagle 12-speed",
        chain: "SRAM Eagle",
        cassette: "10-52T",
        derailleur: "SRAM GX Eagle"
      },
      brakes: {
        type: "4-Piston Hydraulic Disc",
        brand: "SRAM Guide T",
        rotorSize: "200mm front, 180mm rear"
      },
      wheels: {
        size: "29 inch",
        tires: "Maxxis Minion DHF",
        rims: "Tubeless Ready Aluminum"
      },
      features: [
        "Full suspension (150mm travel)",
        "Rock Shox fork",
        "Dropper seat post",
        "Tubeless tire setup",
        "Trail-specific geometry",
        "Reinforced frame protection"
      ]
    }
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
    description: "The ultimate performance e-bike for enthusiasts who demand the best. Premium components and advanced technology for an unmatched riding experience.",
    specifications: {
      motor: {
        type: "Mid-Drive Brushless",
        power: "1200W Peak",
        torque: "140 Nm",
        brand: "Bosch Performance Line CX"
      },
      battery: {
        capacity: "1000Wh",
        type: "Lithium-ion",
        range: "80-100 km",
        chargingTime: "6-8 hours",
        removable: true
      },
      frame: {
        material: "Premium Carbon Fiber",
        size: "M/L/XL",
        weight: "21.2 kg",
        color: "Carbon Black, Titanium"
      },
      drivetrain: {
        gears: "Shimano XT 12-speed",
        chain: "Shimano XT",
        cassette: "10-51T",
        derailleur: "Shimano XT Di2"
      },
      brakes: {
        type: "4-Piston Hydraulic Disc",
        brand: "Shimano XT",
        rotorSize: "203mm front, 180mm rear"
      },
      wheels: {
        size: "28 inch",
        tires: "Continental GP 5000",
        rims: "Carbon Fiber Tubeless"
      },
      features: [
        "Electronic shifting (Di2)",
        "Integrated GPS tracking",
        "Advanced suspension system",
        "Aerodynamic frame design",
        "Premium leather saddle",
        "Wireless charging dock"
      ]
    }
  }
];

export default function ProductDetails() {
  const { id } = useParams();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addItem } = useCart();

  const product = allProducts.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold">Product not found</h1>
            <Button asChild>
              <Link to="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Products
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
    });
  };

  const images = [product.image]; // Could be expanded to multiple images

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground">Products</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-muted">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Image thumbnails - placeholder for multiple images */}
            <div className="flex space-x-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-border'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="outline" className="mb-2">
                    {product.category}
                  </Badge>
                  {product.isNew && (
                    <Badge className="ml-2 bg-primary text-primary-foreground">
                      New
                    </Badge>
                  )}
                  <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="hover:bg-accent/80"
                >
                  <Heart 
                    className={`h-6 w-6 ${
                      isWishlisted ? 'fill-destructive text-destructive' : 'text-muted-foreground'
                    }`} 
                  />
                </Button>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating) 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-foreground">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-bold text-foreground">
                  R{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    R{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.originalPrice && (
                  <Badge variant="destructive" className="text-xs">
                    Save R{(product.originalPrice - product.price).toLocaleString()}
                  </Badge>
                )}
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="text-center">
                  <Zap className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm font-medium">{product.range} km</div>
                  <div className="text-xs text-muted-foreground">Range</div>
                </div>
                <div className="text-center">
                  <Gauge className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm font-medium">{product.maxSpeed} km/h</div>
                  <div className="text-xs text-muted-foreground">Max Speed</div>
                </div>
                <div className="text-center">
                  <Battery className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm font-medium">{product.specifications.battery.capacity}</div>
                  <div className="text-xs text-muted-foreground">Battery</div>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className={`text-sm font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 border-2 border-primary/30"
                disabled={!product.inStock}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - R{product.price.toLocaleString()}
              </Button>
              
              <div className="grid grid-cols-3 gap-2">
                <div className="flex items-center justify-center p-2 text-xs text-muted-foreground">
                  <Truck className="mr-1 h-4 w-4" />
                  Free Shipping
                </div>
                <div className="flex items-center justify-center p-2 text-xs text-muted-foreground">
                  <RotateCcw className="mr-1 h-4 w-4" />
                  30-Day Returns
                </div>
                <div className="flex items-center justify-center p-2 text-xs text-muted-foreground">
                  <Shield className="mr-1 h-4 w-4" />
                  2-Year Warranty
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">About the {product.name}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Perfect for:</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Daily commuting</li>
                        <li>• Urban exploration</li>
                        <li>• Weekend adventures</li>
                        <li>• Eco-friendly transport</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">What's included:</h4>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Complete e-bike</li>
                        <li>• Battery charger</li>
                        <li>• User manual</li>
                        <li>• Basic tools</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).filter(([key]) => key !== 'features').map(([category, specs]) => (
                  <Card key={category}>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4 capitalize flex items-center">
                        {category === 'motor' && <Zap className="mr-2 h-5 w-5" />}
                        {category === 'battery' && <Battery className="mr-2 h-5 w-5" />}
                        {category === 'frame' && <Settings className="mr-2 h-5 w-5" />}
                        {category === 'drivetrain' && <Settings className="mr-2 h-5 w-5" />}
                        {category === 'brakes' && <Award className="mr-2 h-5 w-5" />}
                        {category === 'wheels' && <Settings className="mr-2 h-5 w-5" />}
                        {category}
                      </h3>
                      <div className="space-y-3">
                        {Object.entries(specs as Record<string, string | boolean>).map(([key, value]) => (
                          <div key={key} className="flex justify-between items-center">
                            <span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                            <span className="text-foreground font-medium">
                              {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="features" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6">Key Features</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {product.specifications.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
                        <Award className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold">Customer Reviews</h3>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating) 
                                ? 'fill-yellow-400 text-yellow-400' 
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-medium">{product.rating} out of 5</span>
                      <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Customer reviews will be displayed here.</p>
                    <p className="text-sm mt-2">This feature is coming soon!</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Back to Products */}
        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link to="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Products
            </Link>
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
}