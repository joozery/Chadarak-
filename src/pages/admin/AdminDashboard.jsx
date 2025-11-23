import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useData } from '@/contexts/DataContext';
import { Package, FileText, Image, Settings, Layout } from 'lucide-react';

const AdminDashboard = () => {
  const { products, blogPosts, images } = useData();

  const stats = [
    {
      title: 'สินค้า',
      count: products.length,
      icon: Package,
      link: '/admin/products',
      color: 'bg-blue-500'
    },
    {
      title: 'บทความ',
      count: blogPosts.length,
      icon: FileText,
      link: '/admin/blog',
      color: 'bg-green-500'
    },
    {
      title: 'รูปภาพ',
      count: Object.values(images).flat().length,
      icon: Image,
      link: '/admin/images',
      color: 'bg-purple-500'
    },
    {
      title: 'หน้าเว็บ',
      count: 4,
      icon: Layout,
      link: '/admin/pages',
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="p-8 bg-transparent">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.title} to={stat.link}>
            <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-2 uppercase tracking-wide">{stat.title}</p>
                    <p className="text-4xl font-bold text-gray-900">{stat.count}</p>
                  </div>
                  <div className={`${stat.color} p-4 rounded-xl shadow-lg`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">จัดการข้อมูล</CardTitle>
            <CardDescription>เพิ่ม แก้ไข หรือลบข้อมูลต่างๆ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/admin/products">
              <Button variant="outline" className="w-full justify-start h-12 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all">
                <Package className="w-5 h-5 mr-3 text-[#D4AF37]" />
                <span className="font-medium">จัดการสินค้า</span>
              </Button>
            </Link>
            <Link to="/admin/blog">
              <Button variant="outline" className="w-full justify-start h-12 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all">
                <FileText className="w-5 h-5 mr-3 text-[#D4AF37]" />
                <span className="font-medium">จัดการบทความ</span>
              </Button>
            </Link>
            <Link to="/admin/images">
              <Button variant="outline" className="w-full justify-start h-12 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all">
                <Image className="w-5 h-5 mr-3 text-[#D4AF37]" />
                <span className="font-medium">จัดการรูปภาพ</span>
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">การตั้งค่า</CardTitle>
            <CardDescription>ปรับแต่งหน้าเว็บและช่องทางติดต่อ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/admin/pages">
              <Button variant="outline" className="w-full justify-start h-12 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all">
                <Layout className="w-5 h-5 mr-3 text-[#D4AF37]" />
                <span className="font-medium">แก้ไขหน้าเว็บ</span>
              </Button>
            </Link>
            <Link to="/admin/settings">
              <Button variant="outline" className="w-full justify-start h-12 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all">
                <Settings className="w-5 h-5 mr-3 text-[#D4AF37]" />
                <span className="font-medium">ตั้งค่าช่องทางติดต่อ</span>
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

