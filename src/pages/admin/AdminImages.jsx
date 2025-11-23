import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Upload, Trash2 } from 'lucide-react';

const AdminImages = () => {
  const { images, addImage, deleteImage } = useData();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('hero');
  const [imageUrl, setImageUrl] = useState('');

  const categories = [
    { value: 'hero', label: 'Hero Images' },
    { value: 'products', label: 'Product Images' },
    { value: 'portfolio', label: 'Portfolio Images' },
    { value: 'blog', label: 'Blog Images' },
    { value: 'general', label: 'General Images' }
  ];

  const handleAddImage = () => {
    if (!imageUrl.trim()) {
      toast({
        variant: 'destructive',
        description: 'กรุณากรอก URL รูปภาพ',
      });
      return;
    }

    addImage(selectedCategory, imageUrl);
    toast({
      description: 'เพิ่มรูปภาพสำเร็จ',
    });
    setImageUrl('');
  };

  const handleDelete = (imageId) => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรูปภาพนี้?')) {
      deleteImage(selectedCategory, imageId);
      toast({
        description: 'ลบรูปภาพสำเร็จ',
      });
    }
  };

  return (
    <div className="p-8 bg-transparent">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">จัดการรูปภาพ</h1>
        <p className="text-gray-600">อัปโหลดและจัดการรูปภาพในแต่ละหมวดหมู่</p>
      </div>

      <Card className="mb-6 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>เพิ่มรูปภาพ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category">หมวดหมู่</Label>
              <Select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="imageUrl">URL รูปภาพ</Label>
              <div className="flex gap-2">
                <Input
                  id="imageUrl"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
                <Button
                  onClick={handleAddImage}
                  className="bg-[#D4AF37] hover:bg-[#B8941F]"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  เพิ่ม
                </Button>
              </div>
            </div>
          </CardContent>
      </Card>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b">
          <CardTitle className="text-xl">
            {categories.find(c => c.value === selectedCategory)?.label} 
            ({images[selectedCategory]?.length || 0} รูป)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {images[selectedCategory]?.map((image) => (
                <div key={image.id} className="relative group">
                  <div className="aspect-square overflow-hidden rounded-lg border-2 border-gray-200 group-hover:border-[#D4AF37] transition-all">
                    <img
                      src={image.url}
                      alt="Uploaded"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300';
                      }}
                    />
                  </div>
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                    onClick={() => handleDelete(image.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {(!images[selectedCategory] || images[selectedCategory].length === 0) && (
                <div className="col-span-full text-center text-gray-500 py-8">
                  ยังไม่มีรูปภาพในหมวดหมู่นี้
                </div>
              )}
            </div>
          </CardContent>
        </Card>
    </div>
  );
};

export default AdminImages;

