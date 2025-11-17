import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  TrendingUp, 
  Leaf, 
  Lightbulb,
  Award,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Transparansi",
      description: "Kami berkomitmen untuk transparansi harga dan kualitas produk di setiap transaksi"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Pemberdayaan Petani",
      description: "Membantu petani mendapatkan harga yang adil dan akses langsung ke pasar"
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Inovasi Berkelanjutan",
      description: "Menggunakan teknologi AI untuk solusi pertanian yang lebih efisien"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Kualitas Terjamin",
      description: "Hanya produk berkualitas tinggi dari mitra terpercaya"
    }
  ];

  const milestones = [
    { year: "2024 Q1", title: "Peluncuran Platform", description: "Memulai pilot di 3 kabupaten di Jawa" },
    { year: "2024 Q2", title: "1000+ Petani", description: "Bergabung dengan 50+ UMKM lokal" },
    { year: "2024 Q3", title: "AI Assistant", description: "Meluncurkan fitur prediksi harga dan crop advisor" },
    { year: "2024 Q4", title: "Ekspansi Regional", description: "Menjangkau 10 provinsi di Indonesia" }
  ];

  const team = [
    { role: "Founder & CEO", name: "Budi Santoso", bg: "from-primary/20 to-primary/10" },
    { role: "CTO", name: "Ani Wijaya", bg: "from-info/20 to-info/10" },
    { role: "Head of Operations", name: "Rudi Hartono", bg: "from-success/20 to-success/10" },
    { role: "AI/ML Lead", name: "Siti Nurhaliza", bg: "from-warning/20 to-warning/10" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-[hsl(var(--hero-gradient-end))] py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 text-8xl">🌾</div>
          <div className="absolute bottom-20 right-10 text-8xl">🌱</div>
          <div className="absolute top-40 right-1/4 text-6xl">🍅</div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
              Tentang AgroConnect
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Platform e-commerce agrikultur berbasis AI yang menghubungkan petani Indonesia 
              dengan pasar modern untuk masa depan pertanian yang lebih baik
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Misi Kami</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Memberdayakan petani Indonesia dengan teknologi digital, memastikan harga yang adil, 
                  dan membangun rantai pasok pertanian yang efisien dan berkelanjutan.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-info/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-info" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Visi Kami</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Menjadi platform agrikultur digital terdepan di Indonesia yang mengintegrasikan 
                  AI untuk meningkatkan produktivitas dan kesejahteraan petani lokal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Nilai-Nilai Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Prinsip yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, idx) => (
              <Card key={idx} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary group-hover:scale-110 transition-transform">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Journey/Timeline */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Perjalanan Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Milestone penting dalam membangun ekosistem pertanian digital
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {milestones.map((milestone, idx) => (
              <Card key={idx} className="border-l-4 border-primary hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <Badge className="text-lg px-4 py-2 bg-primary text-primary-foreground">
                        {milestone.year}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                    <CheckCircle2 className="h-6 w-6 text-success flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Tim Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Orang-orang berdedikasi di balik AgroConnect
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {team.map((member, idx) => (
              <Card key={idx} className="overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`h-48 bg-gradient-to-br ${member.bg} flex items-center justify-center text-7xl`}>
                  👤
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-[hsl(var(--hero-gradient-end))]">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-foreground mb-2">1000+</div>
              <div className="text-primary-foreground/80 text-lg">Petani Mitra</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-foreground mb-2">5000+</div>
              <div className="text-primary-foreground/80 text-lg">Produk Tersedia</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-foreground mb-2">10+</div>
              <div className="text-primary-foreground/80 text-lg">Provinsi Terjangkau</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-foreground mb-2">50+</div>
              <div className="text-primary-foreground/80 text-lg">UMKM Partner</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-accent/20 border-2 border-primary/20">
            <CardContent className="p-12 text-center">
              <Leaf className="h-16 w-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Bergabunglah dengan Revolusi Pertanian Digital
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Mari bersama membangun masa depan pertanian Indonesia yang lebih baik, 
                transparan, dan berkelanjutan
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button size="lg" className="gap-2 group">
                    Daftar Sekarang
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button size="lg" variant="outline" className="gap-2">
                    Jelajahi Produk
                    <TrendingUp className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default About;
