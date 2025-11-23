import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Save } from 'lucide-react';

const AdminPages = () => {
  const { pageContent, updatePageContent } = useData();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('home');
  const [formData, setFormData] = useState(pageContent);

  const handleSave = (page) => {
    updatePageContent(page, formData[page]);
    toast({
      description: `บันทึกข้อมูลหน้า ${page} สำเร็จ`,
    });
  };

  const tabs = [
    { id: 'home', label: 'หน้าแรก' },
    { id: 'about', label: 'เกี่ยวกับเรา' },
    { id: 'portfolio', label: 'ผลงาน' },
    { id: 'blog', label: 'บทความ' }
  ];

  return (
    <div className="p-8 bg-transparent">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">แก้ไขหน้าเว็บ</h1>
        <p className="text-gray-600">แก้ไขเนื้อหาในหน้าเว็บต่างๆ</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-white/80 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-gray-200">
        {tabs.map(tab => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'default' : 'ghost'}
            onClick={() => setActiveTab(tab.id)}
            className={`transition-all ${
              activeTab === tab.id 
                ? 'bg-[#D4AF37] hover:bg-[#B8941F] text-white shadow-md' 
                : 'hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>แก้ไขเนื้อหา - {tabs.find(t => t.id === activeTab)?.label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>เนื้อหา (HTML)</Label>
              <Textarea
                value={formData[activeTab]?.content || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  [activeTab]: { ...formData[activeTab], content: e.target.value }
                })}
                rows={15}
                placeholder="กรุณากรอกเนื้อหาในรูปแบบ HTML"
              />
            </div>
            <Button
              onClick={() => handleSave(activeTab)}
              className="bg-[#D4AF37] hover:bg-[#B8941F]"
            >
              <Save className="w-4 h-4 mr-2" />
              บันทึก
            </Button>
          </CardContent>
        </Card>
    </div>
  );
};

export default AdminPages;

