import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import { Search, Filter, MapPin, Star, TrendingUp, Leaf } from "lucide-react";

// Mock product data
const mockProducts = [
  { id: "1", name: "Beras Organik Premium", category: "Hasil Tani", price: 15000, unit: "kg", location: "Yogyakarta", rating: 4.8, stock: 500, image: "🌾", seller: "Pak Budi Farm", organic: true },
  { id: "2", name: "Cabai Merah Keriting", category: "Hasil Tani", price: 45000, unit: "kg", location: "Bandung", rating: 4.6, stock: 200, image: "🌶️", seller: "Mitra Tani Jaya", organic: false },
  { id: "3", name: "Bibit Tomat Unggul", category: "Bibit", price: 25000, unit: "pack", location: "Malang", rating: 4.9, stock: 150, image: "🍅", seller: "Bibit Nusantara", organic: true },
  { id: "4", name: "Pupuk Organik Kompos", category: "Obat & Pupuk", price: 35000, unit: "karung", location: "Bogor", rating: 4.7, stock: 300, image: "🌱", seller: "Agro Sejahtera", organic: true },
  { id: "5", name: "Jagung Manis Segar", category: "Hasil Tani", price: 8000, unit: "kg", location: "Lampung", rating: 4.5, stock: 800, image: "🌽", seller: "Kebun Sari", organic: false },
  { id: "6", name: "Telur Ayam Kampung", category: "Hasil Ternak", price: 2500, unit: "butir", location: "Semarang", rating: 4.8, stock: 1000, image: "🥚", seller: "Peternakan Maju", organic: true },
  { id: "7", name: "Cangkul Premium", category: "Alat Pertanian", price: 125000, unit: "unit", location: "Surabaya", rating: 4.6, stock: 50, image: "⚒️", seller: "Toko Alat Tani", organic: false },
  { id: "8", name: "Sambal Matah Khas Bali", category: "Produk Olahan", price: 35000, unit: "botol", location: "Bali", rating: 4.9, stock: 120, image: "🌶️", seller: "UMKM Sari Rasa", organic: true },
];

const categories = ["Semua", "Hasil Tani", "Hasil Ternak", "Bibit", "Obat & Pupuk", "Alat Pertanian", "Produk Olahan"];
const locations = ["Semua Lokasi", "Yogyakarta", "Bandung", "Malang", "Bogor", "Lampung", "Semarang", "Surabaya", "Bali"];

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedLocation, setSelectedLocation] = useState("Semua Lokasi");
  const [sortBy, setSortBy] = useState("popular");

  const filteredProducts = mockProducts
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "Semua" || product.category === selectedCategory;
      const matchesLocation = selectedLocation === "Semua Lokasi" || product.location === selectedLocation;
      return matchesSearch && matchesCategory && matchesLocation;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.rating - a.rating; // default popular
    });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Search Section */}
      <section className="bg-gradient-to-br from-primary to-[hsl(var(--hero-gradient-end))] py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4 text-center animate-fade-in">
            Marketplace Produk Pertanian
          </h1>
          <p className="text-lg text-primary-foreground/90 mb-8 text-center max-w-2xl mx-auto">
            Temukan produk berkualitas langsung dari petani dan UMKM lokal Indonesia
          </p>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-2 bg-background/10 backdrop-blur-sm p-2 rounded-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Cari produk, bibit, pupuk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background border-none"
                />
              </div>
              <Button variant="secondary" size="lg">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="border-b bg-card sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="font-semibold text-foreground">Filter:</span>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Lokasi" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Paling Populer</SelectItem>
                <SelectItem value="rating">Rating Tertinggi</SelectItem>
                <SelectItem value="price-low">Harga Terendah</SelectItem>
                <SelectItem value="price-high">Harga Tertinggi</SelectItem>
              </SelectContent>
            </Select>

            <div className="ml-auto text-sm text-muted-foreground">
              Menampilkan {filteredProducts.length} produk
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Produk tidak ditemukan</h3>
              <p className="text-muted-foreground">Coba ubah filter atau kata kunci pencarian</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} to={`/products/${product.id}`}>
                  <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary cursor-pointer h-full">
                    <CardContent className="p-0">
                      <div className="aspect-square bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center text-8xl relative overflow-hidden">
                        <span className="group-hover:scale-110 transition-transform duration-300">{product.image}</span>
                        {product.organic && (
                          <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
                            <Leaf className="h-3 w-3 mr-1" />
                            Organik
                          </Badge>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-foreground line-clamp-2 flex-1 group-hover:text-primary transition-colors">
                            {product.name}
                          </h3>
                        </div>
                        
                        <div className="flex items-center gap-1 mb-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{product.location}</span>
                        </div>

                        <div className="flex items-center gap-1 mb-3">
                          <Star className="h-4 w-4 fill-warning text-warning" />
                          <span className="font-medium text-foreground">{product.rating}</span>
                          <span className="text-sm text-muted-foreground ml-1">({product.stock} stok)</span>
                        </div>

                        <div className="flex items-end justify-between">
                          <div>
                            <div className="text-2xl font-bold text-primary">
                              Rp {product.price.toLocaleString('id-ID')}
                            </div>
                            <div className="text-sm text-muted-foreground">per {product.unit}</div>
                          </div>
                          {product.rating > 4.7 && (
                            <Badge variant="secondary" className="gap-1">
                              <TrendingUp className="h-3 w-3" />
                              Top
                            </Badge>
                          )}
                        </div>

                        <div className="text-xs text-muted-foreground mt-2">
                          oleh {product.seller}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Products;
