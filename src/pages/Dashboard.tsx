import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, TrendingUp, Users, Plus, Truck, BarChart3 } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  location?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const isAuth = localStorage.getItem("isAuthenticated");
    const userData = localStorage.getItem("user");
    
    if (!isAuth || !userData) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  const getDashboardContent = () => {
    switch (user.role) {
      case "FARMER":
        return (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">+2 dari bulan lalu</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pesanan Aktif</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-xs text-muted-foreground">3 perlu diproses</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pendapatan Bulan Ini</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Rp 4.5jt</div>
                  <p className="text-xs text-success">+12% dari bulan lalu</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Rating</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.8</div>
                  <p className="text-xs text-muted-foreground">dari 24 ulasan</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Aksi Cepat</CardTitle>
                  <CardDescription>Kelola produk dan pesanan Anda</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" size="lg">
                    <Plus className="mr-2 h-5 w-5" />
                    Tambah Produk Baru
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <Package className="mr-2 h-5 w-5" />
                    Kelola Stok
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    Lihat Rekomendasi Harga AI
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Asisten Bertani AI</CardTitle>
                  <CardDescription>Tips dan saran untuk hasil panen optimal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-success/10 rounded-lg p-4 border border-success/20">
                    <p className="text-sm font-medium text-success mb-2">💡 Rekomendasi Hari Ini</p>
                    <p className="text-sm text-foreground">
                      Cuaca cerah minggu ini cocok untuk panen tomat. Harga pasar sedang naik 15%.
                    </p>
                  </div>
                  <Button variant="outline" className="w-full">
                    Tanya AI Sekarang
                  </Button>
                </CardContent>
              </Card>
            </div>
          </>
        );

      case "UMKM":
        return (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Produk Olahan</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-xs text-muted-foreground">4 kategori</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Penjualan Bulan Ini</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Rp 3.2jt</div>
                  <p className="text-xs text-success">+8% dari bulan lalu</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Stok Tersedia</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">156</div>
                  <p className="text-xs text-warning">5 produk stok menipis</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Rating Produk</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.7</div>
                  <p className="text-xs text-muted-foreground">dari 18 ulasan</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Kelola Bisnis UMKM</CardTitle>
                <CardDescription>Akses cepat ke fitur utama</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-3">
                <Button className="justify-start" size="lg">
                  <Plus className="mr-2 h-5 w-5" />
                  Tambah Produk
                </Button>
                <Button variant="outline" className="justify-start" size="lg">
                  <Package className="mr-2 h-5 w-5" />
                  Manajemen Stok
                </Button>
                <Button variant="outline" className="justify-start" size="lg">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Analisis Penjualan
                </Button>
              </CardContent>
            </Card>
          </>
        );

      case "MITRA":
        return (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pesanan Aktif</CardTitle>
                  <Truck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground">2 siap diambil</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pengiriman Selesai</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28</div>
                  <p className="text-xs text-success">+5 minggu ini</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pendapatan</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Rp 2.1jt</div>
                  <p className="text-xs text-success">+10% minggu lalu</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Rating Driver</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.9</div>
                  <p className="text-xs text-muted-foreground">dari 32 ulasan</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Aksi Pengiriman</CardTitle>
                <CardDescription>Kelola rute dan pesanan Anda</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-3">
                <Button className="justify-start" size="lg">
                  <Truck className="mr-2 h-5 w-5" />
                  Pesanan Baru
                </Button>
                <Button variant="outline" className="justify-start" size="lg">
                  <Package className="mr-2 h-5 w-5" />
                  Riwayat Pengiriman
                </Button>
                <Button variant="outline" className="justify-start" size="lg">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Optimasi Rute AI
                </Button>
              </CardContent>
            </Card>
          </>
        );

      default: // USER (Pembeli)
        return (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pesanan Aktif</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">1 dalam pengiriman</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Belanja</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Rp 850rb</div>
                  <p className="text-xs text-muted-foreground">bulan ini</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Produk Favorit</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                  <p className="text-xs text-muted-foreground">disimpan</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Poin Reward</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">250</div>
                  <p className="text-xs text-success">+50 poin baru</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Rekomendasi Produk Untuk Anda</CardTitle>
                <CardDescription>Berdasarkan riwayat belanja dan preferensi</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="bg-muted rounded-lg h-32 mb-3" />
                      <h4 className="font-semibold mb-1">Produk Fresh {i}</h4>
                      <p className="text-sm text-muted-foreground mb-2">Dari Petani Lokal</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">Rp 25.000/kg</span>
                        <Button size="sm">Beli</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        );
    }
  };

  const getRoleLabel = (role: string) => {
    const labels: Record<string, string> = {
      USER: "Pembeli",
      FARMER: "Petani",
      UMKM: "UMKM",
      MITRA: "Mitra Transportasi",
    };
    return labels[role] || role;
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar isAuthenticated onLogout={handleLogout} />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Selamat datang, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            Dashboard {getRoleLabel(user.role)} • {user.location || "Indonesia"}
          </p>
        </div>

        {getDashboardContent()}
      </div>
    </div>
  );
};

export default Dashboard;
