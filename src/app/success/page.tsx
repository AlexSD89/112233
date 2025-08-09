"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  CheckCircle,
  ArrowRight,
  Download,
  MessageCircle,
  Phone,
  Mail,
  Calendar,
  Clock,
  User,
  Building,
  FileText,
  ExternalLink
} from 'lucide-react';

interface OrderSuccess {
  orderId: string;
  amount: number;
  productName: string;
  estimatedDelivery: string;
  nextSteps: string[];
  contactInfo: {
    email: string;
    phone: string;
    supportHours: string;
  };
}

export default function SuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [orderSuccess, setOrderSuccess] = useState<OrderSuccess | null>(null);
  const [loading, setLoading] = useState(true);

  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (orderId) {
      // 模拟订单成功信息
      const mockOrderSuccess: OrderSuccess = {
        orderId: orderId,
        amount: 65000,
        productName: '智能客服助手',
        estimatedDelivery: '2025-01-15',
        nextSteps: [
          '我们的技术团队将在24小时内联系您',
          '确认项目需求和实施计划',
          '开始系统配置和集成工作',
          '提供培训和技术支持',
          '完成项目交付和验收'
        ],
        contactInfo: {
          email: 'support@zhilink.com',
          phone: '400-123-4567',
          supportHours: '7x24小时'
        }
      };

      setTimeout(() => {
        setOrderSuccess(mockOrderSuccess);
        setLoading(false);
      }, 1000);
    }
  }, [orderId]);

  const handleDownloadInvoice = () => {
    // 模拟下载发票
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,发票内容';
    link.download = `invoice-${orderId}.pdf`;
    link.click();
  };

  const handleContactSupport = () => {
    // 模拟联系客服
    window.open('mailto:support@zhilink.com', '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-4xl px-4 py-12">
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

  if (!orderSuccess) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold">订单信息未找到</h1>
            <button 
              onClick={() => router.push('/')}
              className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-4xl px-4 py-12">
        {/* 成功提示 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="mx-auto w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="text-4xl font-bold mb-4">支付成功！</h1>
          <p className="text-lg text-muted-foreground">
            感谢您的购买，我们已收到您的订单
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧：订单信息 */}
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">订单信息</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">订单号</span>
                  <span className="font-mono">{orderSuccess.orderId}</span>
                </div>
                
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">产品名称</span>
                  <span className="font-medium">{orderSuccess.productName}</span>
                </div>
                
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">支付金额</span>
                  <span className="text-2xl font-bold text-green-400">
                    ¥{orderSuccess.amount.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">预计交付</span>
                  <span className="font-medium">{orderSuccess.estimatedDelivery}</span>
                </div>
              </div>
            </div>

            {/* 后续步骤 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ArrowRight className="w-5 h-5 text-blue-400" />
                后续步骤
              </h3>
              
              <div className="space-y-3">
                {orderSuccess.nextSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-blue-400">{index + 1}</span>
                    </div>
                    <span className="text-sm">{step}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧：操作和联系 */}
          <div className="space-y-6">
            {/* 快速操作 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">快速操作</h3>
              
              <div className="space-y-3">
                <button
                  onClick={handleDownloadInvoice}
                  className="w-full flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-5 h-5 text-blue-400" />
                    <div className="text-left">
                      <div className="font-medium">下载发票</div>
                      <div className="text-sm text-muted-foreground">PDF格式</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </button>
                
                <button
                  onClick={() => router.push('/chat')}
                  className="w-full flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-green-400" />
                    <div className="text-left">
                      <div className="font-medium">在线咨询</div>
                      <div className="text-sm text-muted-foreground">AI助手支持</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </button>
                
                <button
                  onClick={() => router.push('/settings')}
                  className="w-full flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-purple-400" />
                    <div className="text-left">
                      <div className="font-medium">账户设置</div>
                      <div className="text-sm text-muted-foreground">管理个人信息</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* 联系信息 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">联系我们</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="font-medium">邮箱支持</div>
                    <div className="text-sm text-muted-foreground">{orderSuccess.contactInfo.email}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                  <Phone className="w-4 h-4 text-green-400" />
                  <div>
                    <div className="font-medium">电话支持</div>
                    <div className="text-sm text-muted-foreground">{orderSuccess.contactInfo.phone}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                  <Clock className="w-4 h-4 text-orange-400" />
                  <div>
                    <div className="font-medium">服务时间</div>
                    <div className="text-sm text-muted-foreground">{orderSuccess.contactInfo.supportHours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 项目时间线 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">项目时间线</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="flex-1">
                    <div className="font-medium">订单确认</div>
                    <div className="text-sm text-muted-foreground">已完成</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                  <div className="flex-1">
                    <div className="font-medium">需求确认</div>
                    <div className="text-sm text-muted-foreground">24小时内</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <div className="flex-1">
                    <div className="font-medium">系统配置</div>
                    <div className="text-sm text-muted-foreground">1-2周</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <div className="flex-1">
                    <div className="font-medium">项目交付</div>
                    <div className="text-sm text-muted-foreground">2-4周</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部操作 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-foreground rounded-lg font-semibold transition-colors"
            >
              返回首页
            </button>
            <button
              onClick={handleContactSupport}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-semibold transition-all duration-200"
            >
              联系客服
            </button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            如有任何问题，请随时联系我们。我们期待为您提供优质的服务！
          </p>
        </motion.div>
      </main>
    </div>
  );
} 