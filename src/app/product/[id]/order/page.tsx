"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { 
  ArrowLeft,
  CreditCard,
  CheckCircle,
  Clock,
  Shield,
  MessageCircle,
  Globe,
  Database,
  User,
  Mail,
  Phone,
  Building,
  FileText,
  AlertCircle
} from 'lucide-react';

interface OrderItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
}

interface OrderForm {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  requirements: string;
}

export default function OrderPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [orderForm, setOrderForm] = useState<OrderForm>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    address: '',
    requirements: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 模拟订单数据
  const mockOrderItems: OrderItem[] = [
    {
      id: 'base',
      name: '智能客服助手 - 基础版',
      description: '24/7全天候服务，智能情感分析，自动问题分类和路由',
      price: 50000,
      quantity: 1
    }
  ];

  // 根据URL参数添加可选配置
  const selectedOptions = searchParams.get('options')?.split(',') || [];
  
  useEffect(() => {
    setTimeout(() => {
      // 添加选择的配置项
      const options = [
        { id: 'multilingual', name: '多语言支持', description: '支持中文、英文、日文等多种语言', price: 15000 },
        { id: 'analytics', name: '高级分析', description: '详细的数据分析和报告功能', price: 10000 },
        { id: 'integration', name: '企业集成', description: '与企业微信、钉钉等系统集成', price: 20000 },
        { id: 'training', name: '培训服务', description: '包含2小时管理员培训', price: 5000 },
        { id: 'support', name: '7x24支持', description: '7x24小时技术支持服务', price: 25000 }
      ];

      const selectedItems = options.filter(option => selectedOptions.includes(option.id));
      const allItems = [...mockOrderItems, ...selectedItems.map(item => ({ ...item, quantity: 1 }))];
      
      setOrderItems(allItems);
      setLoading(false);
    }, 1000);
  }, [selectedOptions]);

  const calculateSubtotal = () => {
    return orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.06; // 6% 税率
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleFormChange = (field: keyof OrderForm, value: string) => {
    setOrderForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!agreedToTerms) {
      alert('请先同意服务条款');
      return;
    }

    setIsSubmitting(true);
    
    // 模拟提交订单
    setTimeout(() => {
      router.push(`/payment?orderId=${Date.now()}&amount=${calculateTotal()}`);
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-white/10 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-white/10 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="h-64 bg-white/10 rounded"></div>
                <div className="h-32 bg-white/10 rounded"></div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-white/10 rounded"></div>
                <div className="h-32 bg-white/10 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-7xl px-4 py-12">
        {/* 返回按钮 */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧：订单详情 */}
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">订单详情</h2>
              
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-start p-4 rounded-lg bg-white/5 border border-white/10">
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">¥{item.price.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">x{item.quantity}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 价格明细 */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">小计</span>
                    <span>¥{calculateSubtotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">税费 (6%)</span>
                    <span>¥{calculateTax().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/10">
                    <span>总计</span>
                    <span className="text-blue-400">¥{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 服务承诺 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">服务承诺</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span className="text-sm">30天无理由退款</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <MessageCircle className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">7x24技术支持</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <Globe className="w-4 h-4 text-purple-400" />
                  <span className="text-sm">全球部署支持</span>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <Database className="w-4 h-4 text-orange-400" />
                  <span className="text-sm">数据安全保障</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：联系信息和支付 */}
          <div className="space-y-6">
            {/* 联系信息表单 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-400" />
                联系信息
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">公司名称 *</label>
                  <input
                    type="text"
                    value={orderForm.companyName}
                    onChange={(e) => handleFormChange('companyName', e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                    placeholder="请输入公司名称"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">联系人 *</label>
                    <input
                      type="text"
                      value={orderForm.contactName}
                      onChange={(e) => handleFormChange('contactName', e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                      placeholder="请输入联系人姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">联系电话 *</label>
                    <input
                      type="tel"
                      value={orderForm.phone}
                      onChange={(e) => handleFormChange('phone', e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                      placeholder="请输入联系电话"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">邮箱地址 *</label>
                  <input
                    type="email"
                    value={orderForm.email}
                    onChange={(e) => handleFormChange('email', e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                    placeholder="请输入邮箱地址"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">公司地址</label>
                  <input
                    type="text"
                    value={orderForm.address}
                    onChange={(e) => handleFormChange('address', e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                    placeholder="请输入公司地址"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">特殊需求</label>
                  <textarea
                    value={orderForm.requirements}
                    onChange={(e) => handleFormChange('requirements', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                    placeholder="请描述您的特殊需求或要求..."
                  />
                </div>
              </div>
            </div>

            {/* 支付方式 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-400" />
                支付方式
              </h3>
              
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 rounded-lg border border-white/20 cursor-pointer hover:bg-white/5">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/20"
                  />
                  <div>
                    <div className="font-medium">银行转账</div>
                    <div className="text-sm text-muted-foreground">推荐企业用户使用</div>
                  </div>
                </label>
                
                <label className="flex items-center gap-3 p-3 rounded-lg border border-white/20 cursor-pointer hover:bg-white/5">
                  <input
                    type="radio"
                    name="payment"
                    value="alipay"
                    checked={paymentMethod === 'alipay'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/20"
                  />
                  <div>
                    <div className="font-medium">支付宝</div>
                    <div className="text-sm text-muted-foreground">快速支付</div>
                  </div>
                </label>
                
                <label className="flex items-center gap-3 p-3 rounded-lg border border-white/20 cursor-pointer hover:bg-white/5">
                  <input
                    type="radio"
                    name="payment"
                    value="wechat"
                    checked={paymentMethod === 'wechat'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-500 bg-white/10 border-white/20"
                  />
                  <div>
                    <div className="font-medium">微信支付</div>
                    <div className="text-sm text-muted-foreground">便捷支付</div>
                  </div>
                </label>
              </div>
            </div>

            {/* 服务条款 */}
            <div className="card p-6">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-4 h-4 text-blue-500 bg-white/10 border-white/20 rounded focus:ring-blue-500 mt-1"
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground">
                  我已阅读并同意
                  <a href="#" className="text-blue-400 hover:text-blue-300 underline">《服务条款》</a>
                  和
                  <a href="#" className="text-blue-400 hover:text-blue-300 underline">《隐私政策》</a>
                </label>
              </div>
            </div>

            {/* 提交按钮 */}
            <div className="card p-6">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || !agreedToTerms}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-600 disabled:to-gray-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    处理中...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    确认下单 ¥{calculateTotal().toLocaleString()}
                  </>
                )}
              </button>
              
              {!agreedToTerms && (
                <div className="flex items-center gap-2 mt-3 text-sm text-yellow-400">
                  <AlertCircle className="w-4 h-4" />
                  请先同意服务条款
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 