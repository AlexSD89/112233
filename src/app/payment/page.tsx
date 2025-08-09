"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  ArrowLeft,
  CreditCard,
  CheckCircle,
  Clock,
  Shield,
  AlertCircle,
  Bank,
  QrCode,
  Copy,
  ExternalLink,
  MessageCircle,
  Phone
} from 'lucide-react';

interface PaymentInfo {
  orderId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  paymentMethod: string;
  bankInfo?: {
    accountName: string;
    accountNumber: string;
    bankName: string;
    swiftCode: string;
  };
  qrCode?: string;
}

export default function PaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const orderId = searchParams.get('orderId');
  const amount = searchParams.get('amount');

  useEffect(() => {
    if (orderId && amount) {
      // 模拟支付信息
      const mockPaymentInfo: PaymentInfo = {
        orderId: orderId,
        amount: parseFloat(amount),
        currency: 'CNY',
        status: 'pending',
        paymentMethod: 'bank',
        bankInfo: {
          accountName: '智链科技有限公司',
          accountNumber: '1234567890123456',
          bankName: '中国工商银行北京分行',
          swiftCode: 'ICBKCNBJ'
        },
        qrCode: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSJ3aGl0ZSIvPgo8dGV4dCB4PSIxMDAiIHk9IjEwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSJibGFjayIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UVJDb2RlPC90ZXh0Pgo8L3N2Zz4K'
      };

      setTimeout(() => {
        setPaymentInfo(mockPaymentInfo);
        setLoading(false);
      }, 1000);
    }
  }, [orderId, amount]);

  const handleCopyAccountNumber = () => {
    if (paymentInfo?.bankInfo?.accountNumber) {
      navigator.clipboard.writeText(paymentInfo.bankInfo.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePaymentComplete = () => {
    // 模拟支付完成
    setPaymentInfo(prev => prev ? { ...prev, status: 'completed' } : null);
    
    setTimeout(() => {
      router.push('/success?orderId=' + orderId);
    }, 2000);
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

  if (!paymentInfo) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold">支付信息未找到</h1>
            <button 
              onClick={() => router.back()}
              className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg"
            >
              返回
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-4xl px-4 py-12">
        {/* 返回按钮 */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧：支付信息 */}
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-6">支付信息</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">订单号</span>
                  <span className="font-mono">{paymentInfo.orderId}</span>
                </div>
                
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">支付金额</span>
                  <span className="text-2xl font-bold text-blue-400">
                    ¥{paymentInfo.amount.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-muted-foreground">支付方式</span>
                  <span className="flex items-center gap-2">
                    {paymentInfo.paymentMethod === 'bank' && <Bank className="w-4 h-4" />}
                    {paymentInfo.paymentMethod === 'alipay' && <CreditCard className="w-4 h-4" />}
                    {paymentInfo.paymentMethod === 'wechat' && <QrCode className="w-4 h-4" />}
                    {paymentInfo.paymentMethod === 'bank' ? '银行转账' : 
                     paymentInfo.paymentMethod === 'alipay' ? '支付宝' : '微信支付'}
                  </span>
                </div>
              </div>
            </div>

            {/* 支付状态 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">支付状态</h3>
              
              <div className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
                {paymentInfo.status === 'pending' && (
                  <>
                    <Clock className="w-5 h-5 text-yellow-400" />
                    <div>
                      <div className="font-medium">等待支付</div>
                      <div className="text-sm text-muted-foreground">请完成支付以继续</div>
                    </div>
                  </>
                )}
                
                {paymentInfo.status === 'processing' && (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400"></div>
                    <div>
                      <div className="font-medium">处理中</div>
                      <div className="text-sm text-muted-foreground">正在验证支付信息</div>
                    </div>
                  </>
                )}
                
                {paymentInfo.status === 'completed' && (
                  <>
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <div>
                      <div className="font-medium">支付成功</div>
                      <div className="text-sm text-muted-foreground">订单已确认</div>
                    </div>
                  </>
                )}
                
                {paymentInfo.status === 'failed' && (
                  <>
                    <AlertCircle className="w-5 h-5 text-red-400" />
                    <div>
                      <div className="font-medium">支付失败</div>
                      <div className="text-sm text-muted-foreground">请重试或联系客服</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 右侧：支付方式 */}
          <div className="space-y-6">
            {paymentInfo.paymentMethod === 'bank' && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Bank className="w-5 h-5 text-blue-400" />
                  银行转账信息
                </h3>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">收款人</span>
                      <span className="font-medium">{paymentInfo.bankInfo?.accountName}</span>
                    </div>
                    
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">银行名称</span>
                      <span className="font-medium">{paymentInfo.bankInfo?.bankName}</span>
                    </div>
                    
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">账号</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-medium">{paymentInfo.bankInfo?.accountNumber}</span>
                        <button
                          onClick={handleCopyAccountNumber}
                          className="p-1 rounded hover:bg-white/10 transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">SWIFT代码</span>
                      <span className="font-mono font-medium">{paymentInfo.bankInfo?.swiftCode}</span>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <div className="text-sm">
                        <div className="font-medium mb-1">重要提醒</div>
                        <ul className="space-y-1 text-muted-foreground">
                          <li>• 请在转账备注中填写订单号：{paymentInfo.orderId}</li>
                          <li>• 转账完成后，我们将在1-2个工作日内确认</li>
                          <li>• 如有疑问，请联系客服：400-123-4567</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {paymentInfo.paymentMethod === 'alipay' && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-400" />
                  支付宝支付
                </h3>
                
                <div className="text-center space-y-4">
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <QrCode className="w-32 h-32 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      请使用支付宝扫描二维码完成支付
                    </p>
                  </div>
                  
                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors">
                    打开支付宝
                  </button>
                </div>
              </div>
            )}

            {paymentInfo.paymentMethod === 'wechat' && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-green-400" />
                  微信支付
                </h3>
                
                <div className="text-center space-y-4">
                  <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    <QrCode className="w-32 h-32 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      请使用微信扫描二维码完成支付
                    </p>
                  </div>
                  
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors">
                    打开微信
                  </button>
                </div>
              </div>
            )}

            {/* 支付按钮 */}
            <div className="card p-6">
              <button
                onClick={handlePaymentComplete}
                disabled={paymentInfo.status === 'completed'}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-600 disabled:to-gray-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              >
                {paymentInfo.status === 'completed' ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    支付完成
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    确认支付
                  </>
                )}
              </button>
              
              {paymentInfo.status === 'pending' && (
                <p className="text-sm text-muted-foreground text-center mt-3">
                  支付完成后，我们将自动跳转到成功页面
                </p>
              )}
            </div>

            {/* 客服支持 */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">需要帮助？</h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                  <MessageCircle className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="font-medium">在线客服</div>
                    <div className="text-sm text-muted-foreground">7x24小时在线服务</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                  <Phone className="w-4 h-4 text-green-400" />
                  <div>
                    <div className="font-medium">电话支持</div>
                    <div className="text-sm text-muted-foreground">400-123-4567</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 