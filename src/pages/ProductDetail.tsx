import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import { ArrowLeft, Star, MapPin, Truck, Shield, MessageCircle, ShoppingCart, Leaf, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock product detail (in real app, fetch from API)
const mockProductDetails: Record<string, any> = {
  "1": {
    id: "1",
    name: "Beras Organik Premium",
    category: "Hasil Tani",
    price: 15000,
    unit: "kg",
    location: "Yogyakarta",
    rating: 4.8,
    reviews: 234,
    stock: 500,
    image: "🌾",
    seller: "Pak Budi Farm",
    sellerRating: 4.9,
    organic: true,
    description: "Beras organik premium dari sawah pilihan di Yogyakarta. Diproses dengan metode tradisional tanpa pestisida kimia. Kualitas terjamin dengan sertifikasi organik nasional.",
    features: ["Bebas Pestisida", "Sertifikat Organik", "Hasil Panen Terbaru", "Pulen & Wangi"],
    specifications: {
      "Jenis": "Beras Putih Organik",
      "Varietas": "IR64 Premium",
      "Kadar Air": "Maksimal 14%",
      "Beras Pecah": "Maksimal 5%",
      "Kemasan": "Karung 50kg / Retail 1-25kg"
    }
  },
  "2": {
    id: "2",
    name: "Cabai Merah Keriting",
    category: "Hasil Tani",
    price: 45000,
    unit: "kg",
    location: "Bandung",
    rating: 4.6,
    reviews: 156,
    stock: 200,
    image: "🌶️",
    seller: "Mitra Tani Jaya",
    sellerRating: 4.7,
    organic: false,
    description: "Cabai merah keriting segar dari kebun Bandung. Tingkat kepedasan medium hingga tinggi, cocok untuk berbagai masakan Indonesia.",
    features: ["Segar Panen Hari Ini", "Tingkat Kepedasan Tinggi", "Warna Merah Cerah", "Ukuran Seragam"],
    specifications: {
      "Jenis": "Cabai Merah Keriting",
      "Grade": "A - Premium",
      "Panjang": "10-15 cm",
      "Kesegaran": "< 24 jam panen",
      "Kemasan": "Karton 10kg / Retail 1kg"
    }
  }
};

const ProductDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const product = mockProductDetails[id || "1"] || mockProductDetails["1"];

  const handleAddToCart = () => {
    toast({
      title: "Ditambahkan ke keranjang",
      description: `${product.name} berhasil ditambahkan`,
    });
  };

  const handleContactSeller = () => {
    toast({
      title: "Menghubungi penjual",
      description: "Fitur chat akan segera tersedia",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <Link to="/products">
          <Button variant="ghost" className="mb-6 gap-2 hover:gap-3 transition-all">
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Produk
          </Button>
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-primary/10 via-accent/20 to-primary/5 flex items-center justify-center text-[200px] relative group">
                <span className="group-hover:scale-110 transition-transform duration-500">{product.image}</span>
                {product.organic && (
                  <Badge className="absolute top-6 right-6 text-lg px-4 py-2 bg-success text-success-foreground">
                    <Leaf className="h-5 w-5 mr-2" />
                    Organik Bersertifikat
                  </Badge>
                )}
                {product.rating > 4.7 && (
                  <Badge className="absolute top-6 left-6 text-lg px-4 py-2 bg-warning text-warning-foreground">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Best Seller
                  </Badge>
                )}
              </div>
            </Card>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center hover:shadow-lg transition-shadow">
                <Shield className="h-8 w-8 mx-auto mb-2 text-success" />
                <div className="text-xs font-medium">Kualitas Terjamin</div>
              </Card>
              <Card className="p-4 text-center hover:shadow-lg transition-shadow">
                <Truck className="h-8 w-8 mx-auto mb-2 text-info" />
                <div className="text-xs font-medium">Pengiriman Cepat</div>
              </Card>
              <Card className="p-4 text-center hover:shadow-lg transition-shadow">
                <MessageCircle className="h-8 w-8 mx-auto mb-2 text-primary" />
                <div className="text-xs font-medium">Support 24/7</div>
              </Card>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">{product.category}</Badge>
              <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-warning text-warning" />
                  <span className="font-semibold text-lg">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviews} ulasan)</span>
                </div>
                <Separator orientation="vertical" className="h-6" />
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span>{product.location}</span>
                </div>
              </div>

              <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg mb-6">
                <div className="text-3xl font-bold text-primary mb-1">
                  Rp {product.price.toLocaleString('id-ID')}
                </div>
                <div className="text-muted-foreground">per {product.unit}</div>
              </div>

              <div className="flex gap-3 mb-6">
                <Button size="lg" onClick={handleAddToCart} className="flex-1 gap-2 group">
                  <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  Tambah ke Keranjang
                </Button>
                <Button size="lg" variant="outline" onClick={handleContactSeller} className="gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Chat Penjual
                </Button>
              </div>

              <Card className="p-4 bg-muted/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Stok Tersedia:</span>
                  <Badge variant={product.stock > 100 ? "default" : "secondary"}>
                    {product.stock} {product.unit}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Penjual:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-primary">{product.seller}</span>
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="text-sm">{product.sellerRating}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Description */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-3">Deskripsi Produk</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </Card>

            {/* Features */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Keunggulan</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.features.map((feature: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 p-3 bg-success/5 rounded-lg border border-success/20">
                    <div className="h-2 w-2 rounded-full bg-success" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Specifications */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Spesifikasi</h3>
              <div className="space-y-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                    <span className="font-medium text-muted-foreground">{key}</span>
                    <span className="font-semibold text-foreground">{value as string}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
