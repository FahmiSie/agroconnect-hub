import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { ArrowRight, TrendingUp, ShoppingCart, Truck, Bot, Users, Leaf, Sprout } from "lucide-react";
import heroImage from "@/assets/hero-farming.jpg";
import iconProduce from "@/assets/icon-produce.png";
import iconFarmerAI from "@/assets/icon-farmer-ai.png";
import iconLogistics from "@/assets/icon-logistics.png";

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[hsl(var(--hero-gradient-end))] opacity-90" />
        <img 
          src={heroImage} 
          alt="Indonesian Farming" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
              Menghubungkan Petani dengan Pembeli Secara Langsung
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8">
              Platform e-commerce pertanian Indonesia yang didukung AI untuk transparansi harga, 
              logistik efisien, dan pemberdayaan petani lokal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto group">
                  Mulai Sekarang
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-background/10 border-primary-foreground/30 text-primary-foreground hover:bg-background/20">
                  Pelajari Lebih Lanjut
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Kenapa Memilih AgroConnect?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Platform lengkap yang menghubungkan seluruh ekosistem pertanian Indonesia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <img src={iconProduce} alt="Fresh Produce" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Marketplace Lengkap</h3>
                <p className="text-muted-foreground">
                  Hasil tani, ternak, bibit, pupuk, alat pertanian, dan produk olahan dalam satu platform
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-12 h-12 text-success" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Prediksi Harga AI</h3>
                <p className="text-muted-foreground">
                  Rekomendasi harga real-time berdasarkan analisis pasar dan tren musiman
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-info/10 rounded-full flex items-center justify-center">
                  <img src={iconFarmerAI} alt="AI Assistant" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Asisten Bertani AI</h3>
                <p className="text-muted-foreground">
                  Saran tanaman, jadwal tanam, dan tips perawatan berdasarkan kondisi lahan Anda
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-warning/10 rounded-full flex items-center justify-center">
                  <img src={iconLogistics} alt="Logistics" className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Logistik Terintegrasi</h3>
                <p className="text-muted-foreground">
                  Mitra transportasi lokal dengan rute optimal dan harga transparan
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <ShoppingCart className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Harga Transparan</h3>
                <p className="text-muted-foreground">
                  Potong rantai tengkulak, petani dapat harga lebih adil, pembeli lebih hemat
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardContent className="pt-8 pb-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
                  <Users className="w-12 h-12 text-success" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Komunitas Petani</h3>
                <p className="text-muted-foreground">
                  Forum diskusi, pelatihan, dan dukungan langsung dari tim kami
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-[hsl(var(--hero-gradient-end))]">
        <div className="container mx-auto px-4 text-center">
          <Leaf className="w-16 h-16 text-primary-foreground mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Siap Bergabung dengan AgroConnect?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Daftar sekarang dan jadilah bagian dari revolusi pertanian digital Indonesia
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="group">
              Daftar Gratis
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary rounded-lg p-2">
                  <Sprout className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-primary">AgroConnect</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Menghubungkan petani Indonesia dengan pasar modern
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Produk</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/products" className="hover:text-primary transition-colors">Marketplace</Link></li>
                <li><Link to="/ai" className="hover:text-primary transition-colors">AI Assistant</Link></li>
                <li><Link to="/logistics" className="hover:text-primary transition-colors">Logistik</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Perusahaan</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/about" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Kontak</Link></li>
                <li><Link to="/careers" className="hover:text-primary transition-colors">Karir</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/privacy" className="hover:text-primary transition-colors">Privasi</Link></li>
                <li><Link to="/terms" className="hover:text-primary transition-colors">Syarat & Ketentuan</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 AgroConnect. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
