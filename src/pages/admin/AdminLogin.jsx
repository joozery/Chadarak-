import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Lock, Shield, ArrowRight, Mail } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate email format
    if (!email || !email.includes('@')) {
      toast({
        variant: 'destructive',
        description: 'กรุณากรอกอีเมลให้ถูกต้อง',
      });
      setIsLoading(false);
      return;
    }

    const success = login(password);
    
    if (success) {
      toast({
        description: 'เข้าสู่ระบบสำเร็จ',
      });
      navigate('/admin/dashboard');
    } else {
      toast({
        variant: 'destructive',
        description: 'รหัสผ่านไม่ถูกต้อง',
      });
    }
    
    setIsLoading(false);
    setPassword('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <Card className="w-full max-w-md border border-gray-200 shadow-xl bg-white">
        <CardHeader className="space-y-1 pb-8">
          {/* Logo/Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center space-y-2">
            <CardTitle className="text-3xl font-bold text-gray-900">Admin Panel</CardTitle>
            <div className="flex items-center justify-center space-x-2">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
              <p className="text-sm font-medium text-[#D4AF37]">Chadarak Decoration</p>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
            </div>
            <CardDescription className="text-gray-600 pt-2">
              กรุณาเข้าสู่ระบบด้วยอีเมลและรหัสผ่านเพื่อเข้าถึงระบบจัดการ
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>อีเมล</span>
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="กรุณากรอกอีเมล"
                  required
                  disabled={isLoading}
                  className="pl-11 h-12 border-2 border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-white"
                />
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center space-x-2">
                <Lock className="w-4 h-4" />
                <span>รหัสผ่าน</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="กรุณากรอกรหัสผ่าน"
                  required
                  disabled={isLoading}
                  className="pl-11 h-12 border-2 border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all bg-white"
                />
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full h-12 bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#D4AF37] text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>กำลังเข้าสู่ระบบ...</span>
                </span>
              ) : (
                <span className="flex items-center justify-center space-x-2">
                  <span>เข้าสู่ระบบ</span>
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </Button>
          </form>

          {/* Footer Info */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              <span className="font-medium">รหัสผ่านเริ่มต้น:</span>{' '}
              <span className="font-mono bg-gray-100 px-2 py-1 rounded text-[#D4AF37]">admin123</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;

