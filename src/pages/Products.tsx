import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List } from "lucide-react";
import ebikeCommuter from "@/assets/ebike-commuter.jpg";
import ebikeMountain from "@/assets/ebike-mountain.jpg";
import heroEbike from "@/assets/hero-ebike.jpg";

// Mock data - will be replaced with real Supabase data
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
  {
    id: "4",
    name: "KK City Cruiser",
    price: 34180,
    image: ebikeCommuter,
    rating: 4.6,
    reviewCount: 234,
    range: 60,
    maxSpeed: 20,
    category: "Commuter",
    isNew: false,
    inStock: true,
  },
  {
    id: "5",
    name: "KK Trail Master",
    price: 70180,
    originalPrice: 75580,
    image: ebikeMountain,
    rating: 4.8,
    reviewCount: 156,
    range: 80,
    maxSpeed: 28,
    category: "Mountain",
    isNew: true,
    inStock: true,
  },
  {
    id: "6",
    name: "KK Speed Demon",
    price: 88180,
    image: heroEbike,
    rating: 4.9,
    reviewCount: 67,
    range: 120,
    maxSpeed: 35,
    category: "Performance",
    isNew: true,
    inStock: true,
  },
];

const categories = ["All", "Commuter", "Mountain", "Performance"];
const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest First", value: "newest" },
  { label: "Best Rating", value: "rating" },
];

export default function Products() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState([0, 90000]);

  const filteredProducts = allProducts
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-8">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold">
              Our E-Bike
              <span className="text-white"> Collection</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the perfect electric bike for your lifestyle. From city commuting to mountain adventures.
            </p>
          </div>

          {/* Filters & Search */}
          <div className="bg-card rounded-lg p-6 mb-8 space-y-6 border border-border/50">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search e-bikes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>

            {/* Filter Controls */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-4 items-center">
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      className={`cursor-pointer transition-all ${
                        selectedCategory === category
                          ? "bg-primary hover:bg-primary/90"
                          : "hover:bg-primary/10 hover:border-primary"
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>

                {/* Sort & View Options */}
                <div className="flex items-center gap-4">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="flex border border-border rounded-lg">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                      className="rounded-r-none"
                    >
                      <Grid className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                      className="rounded-l-none"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Results Count */}
              <div className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} of {allProducts.length} e-bikes
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-8 ${
            viewMode === "grid" 
              ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1 lg:grid-cols-2"
          }`}>
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="space-y-4">
                <div className="text-6xl">🔋</div>
                <h3 className="text-2xl font-semibold">No e-bikes found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <Button 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSortBy("featured");
                  }}
                  className="bg-gradient-primary hover:shadow-electric transition-all"
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          )}

          {/* Load More */}
          {filteredProducts.length > 0 && (
            <div className="text-center mt-12">
              <Button 
                variant="outline"
                size="lg"
                className="border-primary/50 hover:bg-primary/10 hover:border-primary"
              >
                Load More E-Bikes
              </Button>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}