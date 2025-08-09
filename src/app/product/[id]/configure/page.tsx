"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  Settings,
  CheckCircle,
  Clock,
  Users,
  Zap,
  Shield,
  Globe,
  Database,
  MessageCircle,
  CreditCard,
  Calculator
} from 'lucide-react';

interface ConfigurationOption {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'required' | 'optional';
  category: string;
}

interface ProductConfiguration {
  id: string;
  title: string;
  basePrice: number;
  options: ConfigurationOption[];
  features: string[];
}

export default function ProductConfigurePage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<ProductConfiguration | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(1);

  // 模拟产品配置数据
  const mockProduct: ProductConfiguration = {
    id: params.id as string,
    title: "智能客服助手",
    basePrice: 50000,
    options: [
      {
        id: "multilingual",
        name: "多语言支持",
        description: "支持中文、英文、日文等多种语言",
        price: 15000,
        type: "optional",
        category: "功能增强"
      },
      {
        id: "analytics",
        name: "高级分析",
        description: "详细的数据分析和报告功能",
        price: 10000,
        type: "optional",
        category: "功能增强"
      },
      {
        id: "integration",
        name: "企业集成",
        description: "与企业微信、钉钉等系统集成",
        price: 20000,
        type: "optional",
        category: "集成服务"
      },
      {
        id: "training",
        name: "培训服务",
        description: "包含2小时管理员培训",
        price: 5000,
        type: "optional",
        category: "服务支持"
      },
      {
        id: "support",
        name: "7x24支持",
        description: "7x24小时技术支持服务",
        price: 25000,
        type: "optional",
        category: "服务支持"
      }
    ],
    features: [
      "24/7全天候服务",
      "智能情感分析",
      "自动问题分类和路由",
      "知识库自动更新",
      "基础数据分析报告"
    ]
  };

  useEffect(() => {
    setTimeout(() => {
      setProduct(mockProduct);
      setLoading(false);
    }, 1000);
  }, [params.id]);

  const handleOptionToggle = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId) 
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const calculateTotalPrice = () => {
    if (!product) return 0;
    
    const selectedOptionsPrice = product.options
      .filter(option => selectedOptions.includes(option.id))
      .reduce((sum, option) => sum + option.price, 0);
    
    return product.basePrice + selectedOptionsPrice;
  };

  const getSelectedOptions = () => {
    return product?.options.filter(option => selectedOptions.includes(option.id)) || [];
  };

  const handleContinue = () => {
    if (activeStep < 3) {
      setActiveStep(activeStep + 1);
    } else {
      // 跳转到订单确认页面
      router.push(`/product/${params.id}/order?options=${selectedOptions.join(',')}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-white/10 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-white/10 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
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

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold">产品未找到</h1>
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
      <main className="mx-auto max-w-7xl px-4 py-12">
        {/* 返回按钮 */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          返回
        </button>

        {/* 步骤指示器 */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  activeStep >= step 
                    ? 'bg-blue-500 border-blue-500 text-white' 
                    : 'border-white/20 text-muted-foreground'
                }`}>
                  {activeStep > step ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="font-semibold">{step}</span>
                  )}
                </div>
                {step < 3 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    activeStep > step ? 'bg-blue-500' : 'bg-white/20'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4">
            <div className="text-center">
              <span className="text-sm text-muted-foreground">
                {activeStep === 1 && '配置选项'}
                {activeStep === 2 && '确认配置'}
                {activeStep === 3 && '订单预览'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：配置选项 */}
          <div className="lg:col-span-2">
            {activeStep === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-4">配置您的 {product.title}</h2>
                  <p className="text-muted-foreground mb-6">
                    选择适合您业务需求的配置选项，我们将为您提供个性化的解决方案。
                  </p>

                  {/* 基础功能 */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-blue-400" />
                      基础功能（已包含）
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 可选配置 */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold mb-4">可选配置</h3>
                    {product.options.map((option) => (
                      <div key={option.id} className="card p-4 border border-white/10">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <input
                                type="checkbox"
                                id={option.id}
                                checked={selectedOptions.includes(option.id)}
                                onChange={() => handleOptionToggle(option.id)}
                                className="w-4 h-4 text-blue-500 bg-white/10 border-white/20 rounded focus:ring-blue-500"
                              />
                              <label htmlFor={option.id} className="font-semibold cursor-pointer">
                                {option.name}
                              </label>
                              <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400">
                                {option.category}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{option.description}</p>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-green-400 font-semibold">¥{option.price.toLocaleString()}</span>
                              <span className="text-muted-foreground">一次性费用</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeStep === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="card p-6"
              >
                <h2 className="text-2xl font-bold mb-6">确认配置</h2>
                
                <div className="space-y-6">
                  {/* 基础信息 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">基础配置</h3>
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <div className="flex justify-between items-center">
                        <span>{product.title} - 基础版</span>
                        <span className="font-semibold">¥{product.basePrice.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* 选择的选项 */}
                  {getSelectedOptions().length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">选择的配置</h3>
                      <div className="space-y-2">
                        {getSelectedOptions().map((option) => (
                          <div key={option.id} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/10">
                            <div>
                              <span className="font-medium">{option.name}</span>
                              <p className="text-sm text-muted-foreground">{option.description}</p>
                            </div>
                            <span className="font-semibold">¥{option.price.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 实施时间 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">实施计划</h3>
                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <span className="font-medium">预计实施时间</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        基础配置：2周 | 可选配置：+1-2周
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="card p-6"
              >
                <h2 className="text-2xl font-bold mb-6">订单预览</h2>
                
                <div className="space-y-6">
                  {/* 订单摘要 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">订单摘要</h3>
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>产品</span>
                          <span>{product.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>配置选项</span>
                          <span>{getSelectedOptions().length} 项</span>
                        </div>
                        <div className="flex justify-between">
                          <span>实施周期</span>
                          <span>2-4 周</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 服务承诺 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">服务承诺</h3>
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
              </motion.div>
            )}
          </div>

          {/* 右侧：价格计算器 */}
          <div className="space-y-6">
            <div className="card p-6 border border-white/10 sticky top-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-blue-400" />
                价格计算
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">基础价格</span>
                  <span>¥{product.basePrice.toLocaleString()}</span>
                </div>
                
                {getSelectedOptions().map((option) => (
                  <div key={option.id} className="flex justify-between">
                    <span className="text-muted-foreground">{option.name}</span>
                    <span>¥{option.price.toLocaleString()}</span>
                  </div>
                ))}
                
                <div className="border-t border-white/10 pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>总计</span>
                    <span className="text-blue-400">¥{calculateTotalPrice().toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleContinue}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {activeStep === 3 ? (
                    <>
                      <CreditCard className="w-4 h-4" />
                      立即下单
                    </>
                  ) : (
                    <>
                      <Settings className="w-4 h-4" />
                      继续配置
                    </>
                  )}
                </button>
                
                {activeStep > 1 && (
                  <button
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="w-full bg-white/10 hover:bg-white/20 text-foreground py-3 px-4 rounded-lg font-semibold transition-colors"
                  >
                    上一步
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 